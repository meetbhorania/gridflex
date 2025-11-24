import { useState } from "react";
import { Brain, TrendingUp, Settings, ArrowUpRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LineChart, Line, AreaChart, Area, BarChart, Bar, ResponsiveContainer } from "recharts";
import { WorkloadAgentModal } from "./modals/WorkloadAgentModal";
import { GridMarketModal } from "./modals/GridMarketModal";
import { OrchestratorModal } from "./modals/OrchestratorModal";

interface AgentStatusProps {
  isDemo: boolean;
}

const generateTrendData = () => {
  return Array.from({ length: 12 }, (_, i) => ({
    hour: i,
    value: Math.floor(Math.random() * 40) + 60,
  }));
};

export const AgentStatus = ({ isDemo }: AgentStatusProps) => {
  const [workloadModalOpen, setWorkloadModalOpen] = useState(false);
  const [gridModalOpen, setGridModalOpen] = useState(false);
  const [orchestratorModalOpen, setOrchestratorModalOpen] = useState(false);

  const workloadData = generateTrendData();
  const carbonData = generateTrendData();
  const decisionData = Array.from({ length: 12 }, (_, i) => ({
    hour: i,
    value: Math.floor(Math.random() * 15) + 5,
  }));

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-foreground">Agent Status</h2>
      
      {/* Modals */}
      <WorkloadAgentModal open={workloadModalOpen} onOpenChange={setWorkloadModalOpen} />
      <GridMarketModal open={gridModalOpen} onOpenChange={setGridModalOpen} />
      <OrchestratorModal open={orchestratorModalOpen} onOpenChange={setOrchestratorModalOpen} />
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Workload Intelligence Agent */}
        <Card className="bg-gradient-blue text-white hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 h-[400px] relative p-0">
          <div className="absolute top-5 left-6 right-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Brain className="h-6 w-6" />
              <h3 className="text-lg font-semibold">Workload Intelligence Agent</h3>
            </div>
            <Badge className="bg-success text-white border-0">ACTIVE</Badge>
          </div>

          <div className="absolute top-[60px] left-6 right-6 grid grid-cols-3 gap-4">
            <div>
              <p className="text-xs opacity-90">Jobs Monitored</p>
              <p className="text-2xl font-bold">{isDemo ? Math.floor(Math.random() * 50) + 230 : 247}</p>
            </div>
            <div>
              <p className="text-xs opacity-90">Deferrable</p>
              <p className="text-2xl font-bold">{isDemo ? Math.floor(Math.random() * 15) + 40 : 45}</p>
            </div>
            <div>
              <p className="text-xs opacity-90">Efficiency</p>
              <p className="text-2xl font-bold">94%</p>
            </div>
          </div>

          <div className="absolute top-[250px] left-6 right-6 h-[100px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={workloadData}>
                <Line type="monotone" dataKey="value" stroke="white" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <button 
            onClick={() => setWorkloadModalOpen(true)}
            className="absolute bottom-5 right-6 text-sm flex items-center gap-1 hover:underline"
          >
            View Details <ArrowUpRight className="h-3 w-3" />
          </button>
        </Card>

        {/* Grid Market Agent */}
        <Card className="bg-gradient-green text-white hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 h-[400px] relative p-0">
          <div className="absolute top-5 left-6 right-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-6 w-6" />
              <h3 className="text-lg font-semibold">Grid Market Agent</h3>
            </div>
            <Badge className="bg-success text-white border-0">ACTIVE</Badge>
          </div>

          <div className="absolute top-[60px] left-6 right-6 grid grid-cols-3 gap-4">
            <div>
              <p className="text-xs opacity-90">Carbon</p>
              <p className="text-2xl font-bold">95g CO2/kWh</p>
            </div>
            <div>
              <p className="text-xs opacity-90">Price</p>
              <p className="text-2xl font-bold">£0.08/kWh</p>
            </div>
            <div>
              <p className="text-xs opacity-90">Forecast</p>
              <p className="text-2xl font-bold">↓ Better</p>
            </div>
          </div>

          <div className="absolute top-[250px] left-6 right-6 h-[100px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={carbonData}>
                <Area type="monotone" dataKey="value" stroke="white" fill="white" fillOpacity={0.3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <button 
            onClick={() => setGridModalOpen(true)}
            className="absolute bottom-5 right-6 text-sm flex items-center gap-1 hover:underline"
          >
            View Details <ArrowUpRight className="h-3 w-3" />
          </button>
        </Card>

        {/* Orchestrator */}
        <Card className="bg-gradient-orange text-gray-900 hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 h-[400px] relative p-0">
          <div className="absolute top-5 left-6 right-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Settings className="h-6 w-6" />
              <h3 className="text-lg font-semibold">Orchestrator</h3>
            </div>
            <Badge className="bg-success text-white border-0">ACTIVE</Badge>
          </div>

          <div className="absolute top-[60px] left-6 right-6 grid grid-cols-3 gap-4">
            <div>
              <p className="text-xs opacity-90">Decisions/min</p>
              <p className="text-2xl font-bold">{isDemo ? Math.floor(Math.random() * 5) + 10 : 12}</p>
            </div>
            <div>
              <p className="text-xs opacity-90">Response</p>
              <p className="text-2xl font-bold">&lt;3min</p>
            </div>
            <div>
              <p className="text-xs opacity-90">Queue</p>
              <p className="text-2xl font-bold">{isDemo ? Math.floor(Math.random() * 3) + 1 : 3}</p>
            </div>
          </div>

          <div className="absolute top-[250px] left-6 right-6 h-[100px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={decisionData}>
                <Bar dataKey="value" fill="rgba(0,0,0,0.2)" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <button 
            onClick={() => setOrchestratorModalOpen(true)}
            className="absolute bottom-5 right-6 text-sm flex items-center gap-1 hover:underline"
          >
            View Details <ArrowUpRight className="h-3 w-3" />
          </button>
        </Card>
      </div>
    </div>
  );
};
