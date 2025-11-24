import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { AgentStatus } from "@/components/dashboard/AgentStatus";
import { Optimization } from "@/components/dashboard/Optimization";
import { Impact } from "@/components/dashboard/Impact";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { Zap, Github, RefreshCw } from "lucide-react";
import { getWorkloadAgentData, getGridAgentData, getOrchestratorData, generateNewDecision } from "@/services/mockData";
import { generateDemo } from "@/services/api";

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
  const [isLoadingDemo, setIsLoadingDemo] = useState(false);
  const [apiError, setApiError] = useState(false);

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

  const runDemo = async () => {
    setDemoState({ ...demoState, isRunning: true });
    setIsLoadingDemo(true);
    setApiError(false);
    
    const loadingToast = toast.loading("Generating demo...");

    try {
      const response = await generateDemo();
      
      if (response.success && response.data) {
        toast.success("Demo data generated successfully!", { id: loadingToast });
        
        // Update dashboard with backend data
        if (response.data.workload_data) {
          setWorkloadData(response.data.workload_data);
        }
        if (response.data.grid_data) {
          setGridData(response.data.grid_data);
        }
        if (response.data.orchestrator_data) {
          setOrchestratorData(response.data.orchestrator_data);
        }
        if (response.data.decisions && response.data.decisions.length > 0) {
          setNewDecisions(response.data.decisions);
        }
        if (response.data.impact_metrics) {
          setDemoMetrics(response.data.impact_metrics);
        }
        
        setIsLoadingDemo(false);
        return;
      } else {
        throw new Error(response.message || "Failed to generate demo");
      }
    } catch (error) {
      console.error("Demo generation failed:", error);
      toast.error("Backend connection failed", { id: loadingToast });
      setApiError(true);
      setIsLoadingDemo(false);
      setDemoState({ ...demoState, isRunning: false });
      return;
    }

    // Fallback to original demo animation if needed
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
    <div className="min-h-screen bg-background flex">
      {/* Left Sidebar */}
      <Sidebar isDemo={demoState.isRunning} />

      {/* Main Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
        <div className="flex-1 flex flex-col">
          {/* Header */}
          <header className="border-b bg-card">
            <div className="container mx-auto px-6 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                    <Zap className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h1 className="text-2xl font-bold text-foreground">GridFlex</h1>
                    <p className="text-xs text-muted-foreground">Intelligent Compute-Energy Convergence</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-6">
                  <TabsList>
                    <TabsTrigger value="agents">Agent Status</TabsTrigger>
                    <TabsTrigger value="optimization">Optimization</TabsTrigger>
                    <TabsTrigger value="impact">Impact</TabsTrigger>
                  </TabsList>
                  
                  <div className="flex items-center gap-2">
                    <Button onClick={runDemo} disabled={demoState.isRunning || isLoadingDemo} size="lg">
                      {isLoadingDemo ? (
                        <>
                          <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                          Generating...
                        </>
                      ) : demoState.isRunning ? (
                        "Demo Running..."
                      ) : (
                        "Run Demo"
                      )}
                    </Button>
                    {apiError && (
                      <Button onClick={runDemo} variant="outline" size="lg">
                        Retry
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </header>

          {/* Main Dashboard Content */}
          <main className="container mx-auto p-6 flex-1">
            <TabsContent value="agents" className="mt-0">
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

            <TabsContent value="optimization" className="mt-0">
              <Optimization isDemo={demoState.isRunning} newDecisions={newDecisions} shiftedBlock={shiftedBlock} />
            </TabsContent>

            <TabsContent value="impact" className="mt-0">
              <Impact isDemo={demoState.isRunning} demoMetrics={demoMetrics} />
            </TabsContent>
          </main>

          {/* Footer */}
          <footer className="border-t bg-card mt-auto">
            <div className="container mx-auto px-6 py-4">
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <p>Built for DEG Hackathon 2025 | GridFlex Team | Meet Bhorania & Manan Suthar</p>
                <a 
                  href="https://github.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-foreground transition-colors"
                >
                  <Github className="h-4 w-4" />
                </a>
              </div>
            </div>
          </footer>
        </div>
      </Tabs>
    </div>
  );
};

export default Dashboard;
