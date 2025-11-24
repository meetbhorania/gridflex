import { Clock, TrendingDown, MapPin, FileText } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface OptimizationProps {
  optimizationData: {
    timeline: any[];
    decisions: any[];
    cost_comparison: {
      without_gridflex: number;
      with_gridflex: number;
      savings_percent: number;
    };
    carbon_comparison: {
      without_gridflex_kg: number;
      with_gridflex_kg: number;
      reduction_percent: number;
    };
  };
}

export const Optimization = ({ optimizationData }: OptimizationProps) => {
  const currentHour = new Date().getHours();

  const getAgentColor = (agent: string) => {
    if (agent.toLowerCase().includes("workload") || agent.toLowerCase().includes("intelligence")) return "bg-blue-500/20 text-blue-700 dark:text-blue-300";
    if (agent.toLowerCase().includes("grid") || agent.toLowerCase().includes("market")) return "bg-green-500/20 text-green-700 dark:text-green-300";
    if (agent.toLowerCase().includes("orchestrator")) return "bg-orange-500/20 text-orange-700 dark:text-orange-300";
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

  const getBlockLabel = (type: string) => {
    switch (type) {
      case "training": return "ML Training";
      case "inference": return "Inference";
      case "batch": return "Batch Processing";
      default: return "Processing";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">Real-Time Optimization View</h2>
        <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-all">
          <FileText className="h-4 w-4" />
          View Full Audit Log
        </button>
      </div>

      {/* Grid Forecast */}
      <Card className="p-6 bg-gradient-to-br from-green-500/5 to-emerald-500/5 border-green-500/20">
        <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
          <TrendingDown className="h-5 w-5 text-green-500" />
          Grid Forecast (Next 6 Hours)
        </h3>
        <div className="flex items-center gap-4">
          <div className="flex-1">
            <p className="text-sm text-muted-foreground mb-2">Carbon intensity expected to drop <span className="font-bold text-green-600">18%</span> in next 3 hours</p>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span className="px-2 py-1 bg-green-500/20 text-green-700 dark:text-green-300 rounded">Optimal: 14:00-17:00</span>
              <span>Target: 95g CO2/kWh</span>
            </div>
          </div>
          <div className="text-right">
            <p className="text-3xl font-bold text-green-600">↓ 18%</p>
            <p className="text-xs text-muted-foreground">Next 3h forecast</p>
          </div>
        </div>
      </Card>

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
            {optimizationData.timeline.map((block: any) => (
              <div
                key={block.id}
                className={`absolute top-2 h-28 ${getBlockColor(block.type)} rounded opacity-80 hover:opacity-100 transition-all duration-500 cursor-pointer flex items-center justify-center text-white text-xs font-medium ${
                  block.deferred ? 'ring-2 ring-orange-400 shadow-[0_0_20px_rgba(251,146,60,0.5)]' : ''
                }`}
                style={{
                  left: `${(block.start / 24) * 100}%`,
                  width: `${(block.duration / 24) * 100}%`,
                }}
                title={`${block.label} (${block.start}:00 - ${block.start + block.duration}:00) | ${block.energy_kwh} kWh${block.deferred ? ' - DEFERRED' : ''}`}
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
            {optimizationData.decisions.map((decision: any, index: number) => {
              const isRegionalShift = decision.decision.toLowerCase().includes('shift') && 
                                     (decision.decision.toLowerCase().includes('region') || 
                                      decision.decision.toLowerCase().includes('glasgow') ||
                                      decision.decision.toLowerCase().includes('london'));
              
              return (
                <div
                  key={decision.id}
                  className={`flex items-start gap-3 p-3 rounded-lg hover:bg-muted transition-all duration-300 animate-fade-in ${
                    isRegionalShift ? 'bg-emerald-500/10 border border-emerald-500/30' : 'bg-muted/50'
                  }`}
                >
                  <div className="flex-shrink-0 mt-1 text-2xl">
                    {isRegionalShift ? <MapPin className="h-6 w-6 text-emerald-600" /> : decision.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <Badge
                        variant="outline"
                        className={`${getAgentColor(decision.agent)} border-0 text-xs`}
                      >
                        {decision.agent}
                      </Badge>
                      {isRegionalShift && (
                        <span className="text-xs font-medium text-emerald-700 dark:text-emerald-300 bg-emerald-500/20 px-2 py-0.5 rounded">
                          🌍 Regional Shift
                        </span>
                      )}
                      <span className="text-xs text-muted-foreground">{decision.timestamp}</span>
                    </div>
                    <p className="text-sm font-medium">
                      {isRegionalShift && !decision.decision.includes('Glasgow') && !decision.decision.includes('London') 
                        ? decision.decision.replace('region', 'Glasgow (renewable-rich)')
                        : decision.decision}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge className={decision.outcome === 'Success' ? 'bg-success text-white border-0 text-xs' : 'bg-gray-500 text-white border-0 text-xs'}>
                        {decision.outcome}
                      </Badge>
                      <span className="text-xs text-muted-foreground">{decision.impact}</span>
                    </div>
                  </div>
                </div>
              );
            })}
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
                  <span className="font-mono">£{optimizationData.cost_comparison.without_gridflex.toFixed(2)}/day</span>
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <div className="h-full bg-gray-400 w-full"></div>
                </div>
                
                <div className="flex items-center justify-between text-sm mt-4">
                  <span className="text-muted-foreground">With GridFlex</span>
                  <span className="font-mono font-bold text-success">£{optimizationData.cost_comparison.with_gridflex.toFixed(2)}/day</span>
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-success" 
                    style={{ width: `${(optimizationData.cost_comparison.with_gridflex / optimizationData.cost_comparison.without_gridflex) * 100}%` }}
                  ></div>
                </div>
                <p className="text-xs text-success font-medium mt-1">
                  £{(optimizationData.cost_comparison.without_gridflex - optimizationData.cost_comparison.with_gridflex).toFixed(2)} saved per day ({optimizationData.cost_comparison.savings_percent}%)
                </p>
              </div>
            </div>

            {/* Carbon comparison */}
            <div>
              <p className="text-sm font-medium mb-3">Daily Carbon</p>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Without GridFlex</span>
                  <span className="font-mono">{optimizationData.carbon_comparison.without_gridflex_kg} kg CO2</span>
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <div className="h-full bg-gray-400 w-full"></div>
                </div>
                
                <div className="flex items-center justify-between text-sm mt-4">
                  <span className="text-muted-foreground">With GridFlex</span>
                  <span className="font-mono font-bold text-success">{optimizationData.carbon_comparison.with_gridflex_kg} kg CO2</span>
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-success" 
                    style={{ width: `${(optimizationData.carbon_comparison.with_gridflex_kg / optimizationData.carbon_comparison.without_gridflex_kg) * 100}%` }}
                  ></div>
                </div>
                <p className="text-xs text-success font-medium mt-1">
                  {(optimizationData.carbon_comparison.without_gridflex_kg - optimizationData.carbon_comparison.with_gridflex_kg).toFixed(0)} kg CO2 reduced ({optimizationData.carbon_comparison.reduction_percent}%)
                </p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
