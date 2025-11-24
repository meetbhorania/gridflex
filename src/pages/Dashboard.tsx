import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { AgentStatus } from "@/components/dashboard/AgentStatus";
import { Optimization } from "@/components/dashboard/Optimization";
import { Impact } from "@/components/dashboard/Impact";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { Zap, Github, RefreshCw } from "lucide-react";
import { generateDemo } from "@/services/api";
import { mapBackendToAgentData, mapBackendToImpactData, mapBackendToOptimizationData, mapBackendToCharts } from "@/services/dataMapper";
import type { BackendResponse } from "@/services/api";

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("agents");
  const [backendData, setBackendData] = useState<BackendResponse | null>(null);
  const [lastUpdated, setLastUpdated] = useState(0);
  const [isLoadingDemo, setIsLoadingDemo] = useState(false);
  const [isLoadingInitial, setIsLoadingInitial] = useState(true);
  const [highlightState, setHighlightState] = useState({
    workload: false,
    grid: false,
    orchestrator: false,
  });

  // Fetch data from backend
  const fetchData = async (isInitial = false) => {
    try {
      const response = await generateDemo();
      
      if (response.success && response.data) {
        setBackendData(response.data);
        setLastUpdated(0);
        
        if (isInitial) {
          setIsLoadingInitial(false);
        }
      } else {
        throw new Error(response.message || "Failed to fetch data");
      }
    } catch (error) {
      console.error("Failed to fetch backend data:", error);
      
      if (isInitial) {
        setIsLoadingInitial(false);
        toast.error("⚠️ Connection lost - Please try again", {
          duration: 5000,
        });
      } else if (!backendData) {
        // Only show error if we have no cached data
        toast.error("⚠️ Connection lost - Using cached data", {
          duration: 3000,
        });
      }
    }
  };

  // Initial data fetch on mount
  useEffect(() => {
    fetchData(true);
  }, []);

  // Auto-refresh every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      fetchData();
    }, 5000);

    return () => clearInterval(interval);
  }, [backendData]);

  // Last updated counter
  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdated((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const runDemo = async () => {
    setIsLoadingDemo(true);
    const loadingToast = toast.loading("Running demo...");

    try {
      const response = await generateDemo();
      
      if (response.success && response.data) {
        // Update data immediately
        setBackendData(response.data);
        setLastUpdated(0);
        
        // Show success and highlight all agents
        toast.success("🎯 Demo Generated - Optimization Complete", { id: loadingToast });
        
        // Pulse all agent cards
        setHighlightState({ workload: true, grid: true, orchestrator: true });
        
        setTimeout(() => {
          setHighlightState({ workload: false, grid: false, orchestrator: false });
        }, 1500);
        
        // Auto-switch to Impact tab after 2 seconds
        setTimeout(() => {
          setActiveTab("impact");
          
          // Flash hero metrics
          const impactData = mapBackendToImpactData(response.data);
          
          // Show final success toast
          setTimeout(() => {
            toast.success(
              `✓ Saved £${impactData.cost_saved.toLocaleString()}, reduced ${impactData.carbon_reduced} tonnes CO2`,
              { duration: 5000 }
            );
          }, 500);
        }, 2000);
        
        setIsLoadingDemo(false);
      } else {
        throw new Error(response.message || "Failed to generate demo");
      }
    } catch (error) {
      console.error("Demo generation failed:", error);
      toast.error("⚠️ Backend connection failed - Please retry", { id: loadingToast });
      setIsLoadingDemo(false);
    }
  };

  // Map backend data for components
  const agentData = backendData ? mapBackendToAgentData(backendData) : null;
  const impactData = backendData ? mapBackendToImpactData(backendData) : null;
  const optimizationData = backendData ? mapBackendToOptimizationData(backendData) : null;
  const chartData = backendData ? mapBackendToCharts(backendData) : null;

  if (isLoadingInitial) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <RefreshCw className="h-12 w-12 animate-spin text-primary mx-auto" />
          <p className="text-muted-foreground">Loading GridFlex Dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left Sidebar */}
      <Sidebar isDemo={false} />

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
                  
                  <Button onClick={runDemo} disabled={isLoadingDemo} size="lg">
                    {isLoadingDemo ? (
                      <>
                        <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                        Running...
                      </>
                    ) : (
                      "Run Demo"
                    )}
                  </Button>
                </div>
              </div>
            </div>
          </header>

          {/* Main Dashboard Content */}
          <main className="container mx-auto p-6 flex-1">
            <TabsContent value="agents" className="mt-0">
              {agentData && (
                <AgentStatus
                  agentData={agentData}
                  highlightState={highlightState}
                />
              )}
            </TabsContent>

            <TabsContent value="optimization" className="mt-0">
              {optimizationData && (
                <Optimization optimizationData={optimizationData} />
              )}
            </TabsContent>

            <TabsContent value="impact" className="mt-0">
              {impactData && chartData && (
                <Impact impactData={impactData} chartData={chartData} />
              )}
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
