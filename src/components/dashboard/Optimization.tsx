import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Brain, TrendingUp, Settings, Clock } from "lucide-react";
import { useEffect, useState } from "react";

interface OptimizationProps {
  isDemo: boolean;
}

interface Decision {
  id: number;
  time: string;
  agent: "workload" | "grid" | "orchestrator";
  text: string;
  outcome: "success" | "pending";
}

const initialDecisions: Decision[] = [
  { id: 1, time: "14:23:45", agent: "orchestrator", text: "Deferred ML training job to 02:00 (low carbon window)", outcome: "success" },
  { id: 2, time: "14:18:12", agent: "grid", text: "Carbon intensity dropping - increased compute allocation", outcome: "success" },
  { id: 3, time: "14:12:33", agent: "workload", text: "Identified 12 deferrable batch jobs (total 45 MWh)", outcome: "success" },
  { id: 4, time: "14:05:21", agent: "orchestrator", text: "Shifted inference workload to region with 40% renewable energy", outcome: "success" },
  { id: 5, time: "13:58:44", agent: "grid", text: "Price spike detected - paused non-critical workloads", outcome: "success" },
];

const workloadBlocks = [
  { start: 0, duration: 4, type: "training", label: "ML Training" },
  { start: 6, duration: 3, type: "inference", label: "Inference" },
  { start: 10, duration: 2, type: "batch", label: "Batch Processing" },
  { start: 14, duration: 4, type: "training", label: "Training" },
  { start: 19, duration: 3, type: "inference", label: "Real-time Inference" },
];

export const Optimization = ({ isDemo }: OptimizationProps) => {
  const [decisions, setDecisions] = useState(initialDecisions);
  const currentHour = new Date().getHours();

  useEffect(() => {
    if (!isDemo) return;

    const interval = setInterval(() => {
      const newDecision: Decision = {
        id: Date.now(),
        time: new Date().toLocaleTimeString('en-US', { hour12: false }),
        agent: ["workload", "grid", "orchestrator"][Math.floor(Math.random() * 3)] as Decision["agent"],
        text: [
          "Optimized workload placement for cost savings",
          "Carbon intensity improved - scaling up operations",
          "Detected price opportunity - shifting compute",
          "Real-time adjustment for grid conditions",
        ][Math.floor(Math.random() * 4)],
        outcome: "success",
      };
      setDecisions((prev) => [newDecision, ...prev.slice(0, 4)]);
    }, 5000);

    return () => clearInterval(interval);
  }, [isDemo]);

  const getAgentIcon = (agent: Decision["agent"]) => {
    switch (agent) {
      case "workload": return <Brain className="h-4 w-4" />;
      case "grid": return <TrendingUp className="h-4 w-4" />;
      case "orchestrator": return <Settings className="h-4 w-4" />;
    }
  };

  const getAgentColor = (agent: Decision["agent"]) => {
    switch (agent) {
      case "workload": return "text-blue-600";
      case "grid": return "text-green-600";
      case "orchestrator": return "text-orange-600";
    }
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
            {workloadBlocks.map((block, idx) => (
              <div
                key={idx}
                className={`absolute top-2 h-28 ${getBlockColor(block.type)} rounded opacity-80 hover:opacity-100 transition-opacity cursor-pointer flex items-center justify-center text-white text-xs font-medium`}
                style={{
                  left: `${(block.start / 24) * 100}%`,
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
            {decisions.map((decision) => (
              <div
                key={decision.id}
                className="bg-secondary rounded-lg p-4 hover:bg-secondary/80 transition-colors animate-fade-in"
              >
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded ${getAgentColor(decision.agent)}`}>
                    {getAgentIcon(decision.agent)}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">{decision.text}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-xs text-muted-foreground">{decision.time}</span>
                      <Badge variant={decision.outcome === "success" ? "default" : "secondary"} className="text-xs">
                        {decision.outcome === "success" ? "Success" : "Pending"}
                      </Badge>
                    </div>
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
