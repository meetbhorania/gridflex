import { useState, useEffect } from "react";
import { Brain, TrendingUp, Settings, Clock } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { generateNewDecision } from "@/services/mockData";
import type { Decision } from "@/services/mockData";

interface OptimizationProps {
  isDemo: boolean;
  newDecisions?: Decision[];
  shiftedBlock?: number | null;
}

const initialDecisions: Decision[] = [
  {
    id: 1,
    timestamp: "14:23:45",
    agent: "Orchestrator",
    icon: "⚙️",
    decision: "Deferred ML training job to 02:00 (low carbon window)",
    outcome: "Success",
    impact: "£120 saved, 0.5 tonnes CO2 reduced"
  },
  {
    id: 2,
    timestamp: "14:18:12",
    agent: "Grid Market Agent",
    icon: "📊",
    decision: "Carbon intensity dropping - increased compute allocation",
    outcome: "Success",
    impact: "15% efficiency gain"
  },
  {
    id: 3,
    timestamp: "14:12:33",
    agent: "Workload Intelligence",
    icon: "🧠",
    decision: "Identified 12 deferrable batch jobs (total 45 MWh)",
    outcome: "Success",
    impact: "Added to optimization queue"
  },
];

const workloadBlocks = [
  { id: 1, start: 0, duration: 4, type: "training", label: "ML Training" },
  { id: 2, start: 6, duration: 3, type: "inference", label: "Inference" },
  { id: 3, start: 10, duration: 2, type: "batch", label: "Batch Processing" },
  { id: 4, start: 14, duration: 4, type: "training", label: "Training" },
  { id: 5, start: 19, duration: 3, type: "inference", label: "Real-time Inference" },
];

export const Optimization = ({ isDemo, newDecisions, shiftedBlock }: OptimizationProps) => {
  const [decisions, setDecisions] = useState<Decision[]>(initialDecisions);
  const currentHour = new Date().getHours();

  useEffect(() => {
    if (newDecisions && newDecisions.length > 0) {
      setDecisions(prev => [...newDecisions, ...prev].slice(0, 10));
    }
  }, [newDecisions]);

  useEffect(() => {
    if (isDemo && !newDecisions) {
      const interval = setInterval(() => {
        const newDecision = generateNewDecision();
        setDecisions((prev) => [newDecision, ...prev].slice(0, 10));
      }, 12000);

      return () => clearInterval(interval);
    }
  }, [isDemo, newDecisions]);

  const getAgentColor = (agent: string) => {
    if (agent.includes("Workload")) return "bg-blue-500/20 text-blue-700 dark:text-blue-300";
    if (agent.includes("Grid")) return "bg-green-500/20 text-green-700 dark:text-green-300";
    if (agent.includes("Orchestrator")) return "bg-orange-500/20 text-orange-700 dark:text-orange-300";
    return "bg-gray-500/20 text-gray-700 dark:text-gray-300";
  };

  const getBlockColor = (type: string) => {
    switch (type) {
      case "training": return "bg-blue-500";
      case "inference": return "bg-green-500";
      case "batch": return "bg-orange-500";
      default: return "bg-gray-500";
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-foreground">Real-Time Optimization View</h2>

      {/* Timeline */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">24-Hour Workload Timeline</h3>
        <div className="relative h-48 bg-secondary rounded-lg p-4">
          {/* Hour markers */}
          <div className="flex justify-between text-xs text-muted-foreground mb-2">
            {Array.from({ length: 25 }, (_, i) => (
              <span key={i}>{i.toString().padStart(2, '0')}:00</span>
            ))}
          </div>

          {/* Timeline bar */}
          <div className="relative h-32 bg-card rounded border border-border">
            {/* Workload blocks */}
            {workloadBlocks.map((block) => (
              <div
                key={block.id}
                className={`absolute top-2 h-28 ${getBlockColor(block.type)} rounded opacity-80 hover:opacity-100 transition-all duration-500 cursor-pointer flex items-center justify-center text-white text-xs font-medium ${
                  shiftedBlock === block.id ? 'ring-2 ring-orange-400 shadow-[0_0_20px_rgba(251,146,60,0.5)]' : ''
                }`}
                style={{
                  left: shiftedBlock === block.id 
                    ? `${(3 / 24) * 100}%`
                    : `${(block.start / 24) * 100}%`,
                  width: `${(block.duration / 24) * 100}%`,
                }}
                title={`${block.label} (${block.start}:00 - ${block.start + block.duration}:00)`}
              >
                {block.label}
              </div>
            ))}

            {/* Current time marker */}
            <div
              className="absolute top-0 bottom-0 w-0.5 bg-red-500 z-10"
              style={{ left: `${(currentHour / 24) * 100}%` }}
            >
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 text-xs text-red-500 font-bold whitespace-nowrap">
                Now
              </div>
            </div>
          </div>

          {/* Legend */}
          <div className="flex gap-4 mt-4 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-blue-500 rounded"></div>
              <span>Training</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded"></div>
              <span>Inference</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-orange-500 rounded"></div>
              <span>Batch</span>
            </div>
          </div>
        </div>
      </Card>

      {/* Bottom section */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        {/* Recent Decisions */}
        <Card className="md:col-span-3 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Recent Decisions</h3>
            <Clock className="h-5 w-5 text-muted-foreground" />
          </div>
          
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {decisions.map((decision, index) => (
              <div
                key={decision.id}
                className={`flex items-start gap-3 p-3 bg-muted/50 rounded-lg hover:bg-muted transition-all duration-300 ${
                  index === 0 && newDecisions ? 'animate-fade-in' : ''
                }`}
              >
                <div className="flex-shrink-0 mt-1 text-2xl">{decision.icon}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <Badge
                      variant="outline"
                      className={`${getAgentColor(decision.agent)} border-0 text-xs`}
                    >
                      {decision.agent}
                    </Badge>
                    <span className="text-xs text-muted-foreground">{decision.timestamp}</span>
                  </div>
                  <p className="text-sm font-medium">{decision.decision}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <Badge className="bg-success text-white border-0 text-xs">
                      {decision.outcome}
                    </Badge>
                    <span className="text-xs text-muted-foreground">{decision.impact}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Comparison Panel */}
        <Card className="md:col-span-2 p-6">
          <h3 className="text-lg font-semibold mb-6">Impact Analysis</h3>
          
          <div className="space-y-6">
            {/* Cost comparison */}
            <div>
              <p className="text-sm font-medium mb-3">Daily Cost</p>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Without GridFlex</span>
                  <span className="font-mono">£180/day</span>
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <div className="h-full bg-gray-400 w-full"></div>
                </div>
                
                <div className="flex items-center justify-between text-sm mt-4">
                  <span className="text-muted-foreground">With GridFlex</span>
                  <span className="font-mono font-bold text-success">£120/day</span>
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <div className="h-full bg-success w-2/3"></div>
                </div>
                <p className="text-xs text-success font-medium mt-1">£60 saved per day (33%)</p>
              </div>
            </div>

            {/* Carbon comparison */}
            <div>
              <p className="text-sm font-medium mb-3">Daily Carbon</p>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Without GridFlex</span>
                  <span className="font-mono">450kg CO2</span>
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <div className="h-full bg-gray-400 w-full"></div>
                </div>
                
                <div className="flex items-center justify-between text-sm mt-4">
                  <span className="text-muted-foreground">With GridFlex</span>
                  <span className="font-mono font-bold text-success">180kg CO2</span>
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <div className="h-full bg-success w-2/5"></div>
                </div>
                <p className="text-xs text-success font-medium mt-1">270kg CO2 reduced (60%)</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
