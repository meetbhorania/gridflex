import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { AgentStatus } from "@/components/dashboard/AgentStatus";
import { Optimization } from "@/components/dashboard/Optimization";
import { Impact } from "@/components/dashboard/Impact";
import { getWorkloadAgentData, getGridAgentData, getOrchestratorData, generateNewDecision } from "@/services/mockData";

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("agents");
  const [workloadData, setWorkloadData] = useState(getWorkloadAgentData());
  const [gridData, setGridData] = useState(getGridAgentData());
  const [orchestratorData, setOrchestratorData] = useState(getOrchestratorData());
  const [lastUpdated, setLastUpdated] = useState(0);
  const [demoState, setDemoState] = useState({
    isRunning: false,
    workloadHighlight: false,
    gridHighlight: false,
    orchestratorHighlight: false,
  });
  const [newDecisions, setNewDecisions] = useState<any[]>([]);
  const [shiftedBlock, setShiftedBlock] = useState<number | null>(null);
  const [demoMetrics, setDemoMetrics] = useState<any>(null);

  // Real-time updates every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      if (!demoState.isRunning) {
        setWorkloadData(getWorkloadAgentData());
        setGridData(getGridAgentData());
        setOrchestratorData(getOrchestratorData());
        setLastUpdated(0);
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [demoState.isRunning]);

  // Last updated counter
  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdated((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const runDemo = () => {
    setDemoState({ ...demoState, isRunning: true });
    toast.success("Demo Mode Activated");

    // Second 0-5: Initialization
    setTimeout(() => {
      setDemoState((prev) => ({ ...prev, workloadHighlight: true, gridHighlight: true, orchestratorHighlight: true }));
    }, 1000);

    setTimeout(() => {
      setDemoState((prev) => ({ ...prev, workloadHighlight: false, gridHighlight: false, orchestratorHighlight: false }));
    }, 5000);

    // Second 5-15: New Workload Detected
    setTimeout(() => {
      setDemoState((prev) => ({ ...prev, workloadHighlight: true }));
      setWorkloadData((prev) => ({
        ...prev,
        jobs_monitored: 252,
        deferrable: 48,
      }));
      const newDecision = generateNewDecision();
      setNewDecisions([newDecision]);
    }, 5000);

    setTimeout(() => {
      setDemoState((prev) => ({ ...prev, workloadHighlight: false }));
    }, 15000);

    // Second 15-25: Grid Analysis
    setTimeout(() => {
      setDemoState((prev) => ({ ...prev, gridHighlight: true }));
      setGridData((prev) => ({
        ...prev,
        carbon: 78,
        price: 0.06,
        forecast: "improving",
      }));
      const newDecision = generateNewDecision();
      setNewDecisions((prev) => [newDecision, ...prev]);
    }, 15000);

    setTimeout(() => {
      setDemoState((prev) => ({ ...prev, gridHighlight: false }));
    }, 25000);

    // Second 25-35: Orchestrator Decision
    setTimeout(() => {
      setDemoState((prev) => ({ ...prev, orchestratorHighlight: true }));
      setOrchestratorData((prev) => ({
        ...prev,
        decisions_per_min: 24,
        response_time: 1.5,
      }));
      setShiftedBlock(1);
      const newDecision = generateNewDecision();
      setNewDecisions((prev) => [newDecision, ...prev]);
    }, 25000);

    setTimeout(() => {
      setDemoState((prev) => ({ ...prev, orchestratorHighlight: false }));
    }, 35000);

    // Second 35-45: Impact Update
    setTimeout(() => {
      setDemoState((prev) => ({
        ...prev,
        workloadHighlight: true,
        gridHighlight: true,
        orchestratorHighlight: true,
      }));
      setActiveTab("impact");
      setDemoMetrics({
        cost_saved: 45890,
        carbon_reduced: 2.35,
        uptime: 99.9,
      });
      toast.success("✓ Optimization Complete - £660 saved, 0.05 MtCO2 reduced");
    }, 35000);

    setTimeout(() => {
      setDemoState((prev) => ({
        ...prev,
        workloadHighlight: false,
        gridHighlight: false,
        orchestratorHighlight: false,
      }));
    }, 38000);

    // Reset after demo
    setTimeout(() => {
      setDemoState({
        isRunning: false,
        workloadHighlight: false,
        gridHighlight: false,
        orchestratorHighlight: false,
      });
      setNewDecisions([]);
      setShiftedBlock(null);
      setDemoMetrics(null);
      setActiveTab("agents");
      setWorkloadData(getWorkloadAgentData());
      setGridData(getGridAgentData());
      setOrchestratorData(getOrchestratorData());
    }, 45000);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto p-6">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">AI Orchestrator Dashboard</h1>
            <p className="text-muted-foreground">
              Real-time monitoring of intelligent workload optimization
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-sm text-muted-foreground">
              Last updated: {lastUpdated}s ago
            </div>
            <Button onClick={runDemo} disabled={demoState.isRunning}>
              {demoState.isRunning ? "Demo Running..." : "Run Demo"}
            </Button>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-6">
            <TabsTrigger value="agents">Agent Status</TabsTrigger>
            <TabsTrigger value="optimization">Optimization</TabsTrigger>
            <TabsTrigger value="impact">Impact</TabsTrigger>
          </TabsList>

          <TabsContent value="agents">
            <AgentStatus
              isDemo={demoState.isRunning}
              demoState={{
                workloadHighlight: demoState.workloadHighlight,
                gridHighlight: demoState.gridHighlight,
                orchestratorHighlight: demoState.orchestratorHighlight,
                workloadData,
                gridData,
                orchestratorData,
              }}
            />
          </TabsContent>

          <TabsContent value="optimization">
            <Optimization isDemo={demoState.isRunning} newDecisions={newDecisions} shiftedBlock={shiftedBlock} />
          </TabsContent>

          <TabsContent value="impact">
            <Impact isDemo={demoState.isRunning} demoMetrics={demoMetrics} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Dashboard;
