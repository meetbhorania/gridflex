import { useState, useEffect } from "react";
import { Brain, TrendingUp, Settings, ArrowUpRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LineChart, Line, AreaChart, Area, BarChart, Bar, ResponsiveContainer } from "recharts";
import { WorkloadAgentModal } from "./modals/WorkloadAgentModal";
import { GridMarketModal } from "./modals/GridMarketModal";
import { OrchestratorModal } from "./modals/OrchestratorModal";
import { getWorkloadAgentData, getGridAgentData, getOrchestratorData } from "@/services/mockData";

interface AgentStatusProps {
  isDemo: boolean;
  demoState?: {
    workloadHighlight?: boolean;
    gridHighlight?: boolean;
    orchestratorHighlight?: boolean;
    workloadData?: any;
    gridData?: any;
    orchestratorData?: any;
  };
}

export const AgentStatus = ({ isDemo, demoState }: AgentStatusProps) => {
  const [workloadModalOpen, setWorkloadModalOpen] = useState(false);
  const [gridModalOpen, setGridModalOpen] = useState(false);
  const [orchestratorModalOpen, setOrchestratorModalOpen] = useState(false);

  const [workloadAgent, setWorkloadAgent] = useState(getWorkloadAgentData(false));
  const [gridAgent, setGridAgent] = useState(getGridAgentData(false));
  const [orchestrator, setOrchestrator] = useState(getOrchestratorData(false));

  useEffect(() => {
    if (demoState?.workloadData) {
      setWorkloadAgent(demoState.workloadData);
    }
    if (demoState?.gridData) {
      setGridAgent(demoState.gridData);
    }
    if (demoState?.orchestratorData) {
      setOrchestrator(demoState.orchestratorData);
    }
  }, [demoState]);

  useEffect(() => {
    if (isDemo) {
      const interval = setInterval(() => {
        setWorkloadAgent(getWorkloadAgentData(true));
        setGridAgent(getGridAgentData(true));
        setOrchestrator(getOrchestratorData(true));
      }, 4000);

      return () => clearInterval(interval);
    }
  }, [isDemo]);

  const workloadData = workloadAgent.trend.map((value, i) => ({ hour: i, value }));
  const carbonData = gridAgent.carbon_trend.map((value, i) => ({ hour: i, value }));
  const decisionData = orchestrator.decision_volume.map((value, i) => ({ hour: i, value }));

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-foreground">Agent Status</h2>
      
      {/* Modals */}
      <WorkloadAgentModal open={workloadModalOpen} onOpenChange={setWorkloadModalOpen} />
      <GridMarketModal open={gridModalOpen} onOpenChange={setGridModalOpen} />
      <OrchestratorModal open={orchestratorModalOpen} onOpenChange={setOrchestratorModalOpen} />
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Workload Intelligence Agent */}
        <Card className={`bg-gradient-blue text-white hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 h-[400px] relative p-0 ${demoState?.workloadHighlight ? 'ring-4 ring-blue-400 shadow-[0_0_30px_rgba(59,130,246,0.5)]' : ''}`}>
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
              <p className="text-2xl font-bold transition-all duration-300">{workloadAgent.jobs_monitored}</p>
            </div>
            <div>
              <p className="text-xs opacity-90">Deferrable</p>
              <p className="text-2xl font-bold transition-all duration-300">{workloadAgent.deferrable}</p>
            </div>
            <div>
              <p className="text-xs opacity-90">Efficiency</p>
              <p className="text-2xl font-bold transition-all duration-300">{workloadAgent.efficiency}%</p>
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
        <Card className={`bg-gradient-green text-white hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 h-[400px] relative p-0 ${demoState?.gridHighlight ? 'ring-4 ring-green-400 shadow-[0_0_30px_rgba(34,197,94,0.5)]' : ''}`}>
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
              <p className="text-2xl font-bold transition-all duration-300">{gridAgent.carbon}g CO2/kWh</p>
            </div>
            <div>
              <p className="text-xs opacity-90">Price</p>
              <p className="text-2xl font-bold transition-all duration-300">£{gridAgent.price.toFixed(2)}/kWh</p>
            </div>
            <div>
              <p className="text-xs opacity-90">Forecast</p>
              <p className="text-2xl font-bold transition-all duration-300">
                {gridAgent.forecast === "improving" ? "↓ Better" : gridAgent.forecast === "stable" ? "→ Stable" : "↑ Higher"}
              </p>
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
        <Card className={`bg-gradient-orange text-gray-900 hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 h-[400px] relative p-0 ${demoState?.orchestratorHighlight ? 'ring-4 ring-orange-400 shadow-[0_0_30px_rgba(251,146,60,0.5)]' : ''}`}>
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
              <p className="text-2xl font-bold transition-all duration-300">{orchestrator.decisions_per_min}</p>
            </div>
            <div>
              <p className="text-xs opacity-90">Response</p>
              <p className="text-2xl font-bold transition-all duration-300">{orchestrator.response_time.toFixed(1)}min</p>
            </div>
            <div>
              <p className="text-xs opacity-90">Queue</p>
              <p className="text-2xl font-bold transition-all duration-300">{orchestrator.queue}</p>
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
