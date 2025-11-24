import { useState, useEffect } from "react";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { AgentStatus } from "@/components/dashboard/AgentStatus";
import { Optimization } from "@/components/dashboard/Optimization";
import { Impact } from "@/components/dashboard/Impact";
import { Button } from "@/components/ui/button";
import { Zap, Play } from "lucide-react";
import { toast } from "sonner";
import { getWorkloadAgentData, getGridAgentData, getOrchestratorData, getImpactMetrics, type Decision } from "@/services/mockData";

type Tab = "agent" | "optimization" | "impact";

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState<Tab>("agent");
  const [isDemo, setIsDemo] = useState(false);
  const [demoState, setDemoState] = useState<any>({});
  const [newDecisions, setNewDecisions] = useState<Decision[]>([]);
  const [shiftedBlock, setShiftedBlock] = useState<number | null>(null);
  const [demoMetrics, setDemoMetrics] = useState<any>({});

  const runDemo = async () => {
  setIsDemo(true);
  setDemoState({});
  setNewDecisions([]);
  setShiftedBlock(null);
  setDemoMetrics({});
  
  toast("🚀 Demo Mode Activated", {
    description: "Connecting to GridFlex backend...",
  });
  
  try {
    // Call your backend
    const response = await fetch('http://localhost:8000/demo/generate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    
    if (!response.ok) {
      throw new Error('Backend connection failed');
    }
    
    const data = await response.json();
    
    toast("✅ Backend Connected", {
      description: "Live optimization data loaded",
    });
    
    // Animate through the updates
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Update Workload Agent
    setDemoState({
      workloadHighlight: true,
      workloadData: {
        jobs_monitored: data.agents.workload.jobs_monitored,
        deferrable: data.agents.workload.deferrable,
        efficiency: data.agents.workload.efficiency,
        trend: [85, 87, 89, 91, 92, 93, 94, 95, 96, 96, 97, 97]
      }
    });
    
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Update Grid Agent
    setDemoState(prev => ({
      ...prev,
      gridHighlight: true,
      gridData: {
        carbon_intensity: data.agents.grid.carbon_intensity,
        energy_price: data.agents.grid.energy_price,
        forecast: data.agents.grid.forecast,
        trend: [95, 93, 90, 88, 85, 82, 80, 78, 75, 72, 70, 68]
      }
    }));
    
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Update Orchestrator
    setDemoState(prev => ({
      ...prev,
      orchestratorHighlight: true,
      orchestratorData: {
        decisions_per_min: data.agents.orchestrator.decisions_per_min,
        response_time: data.agents.orchestrator.response_time,
        queue_size: data.agents.orchestrator.queue_size
      }
    }));
    
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Update metrics
    setDemoMetrics({
      cost_saved: data.impact.total_cost_saved_gbp,
      carbon_reduced: data.impact.total_carbon_reduced_tonnes,
      jobs_optimized: data.impact.total_jobs_optimized,
      uptime: data.impact.system_uptime_percent
    });
    
    // Add recent decisions
    if (data.optimization?.recent_decisions) {
      setNewDecisions(data.optimization.recent_decisions);
    }
    
    toast("🎯 Optimization Complete", {
      description: `£${data.impact.total_cost_saved_gbp.toLocaleString()} saved, ${data.impact.total_carbon_reduced_tonnes}t CO2 reduced`,
    });
    
    setTimeout(() => setIsDemo(false), 2000);
    
  } catch (error) {
    console.error('Demo error:', error);
    toast("❌ Connection Error", {
      description: "Could not connect to backend. Make sure server is running.",
    });
    setIsDemo(false);
  }
};
    
    const decision1: Decision = {
      id: Date.now(),
      timestamp: new Date().toLocaleTimeString('en-GB'),
      agent: "Workload Intelligence",
      icon: "🧠",
      decision: "New compute job detected (500 GPU hours)",
      outcome: "Success",
      impact: "Added to optimization queue"
    };
    setNewDecisions([decision1]);

    // Second 15-25: Grid Analysis
    await new Promise(resolve => setTimeout(resolve, 10000));
    setDemoState({
      gridHighlight: true,
      gridData: {
        ...getGridAgentData(false),
        carbon: 78,
        price: 0.06,
        forecast: "improving",
        carbon_trend: [120, 115, 110, 105, 100, 95, 90, 85, 82, 80, 78, 78]
      }
    });

    const decision2: Decision = {
      id: Date.now() + 1,
      timestamp: new Date().toLocaleTimeString('en-GB'),
      agent: "Grid Market Agent",
      icon: "📊",
      decision: "Grid conditions favorable - carbon dropping by 18%",
      outcome: "Success",
      impact: "Clean energy window identified"
    };
    setNewDecisions([decision2, decision1]);

    // Second 25-35: Orchestrator Decision
    await new Promise(resolve => setTimeout(resolve, 10000));
    setActiveTab("optimization");
    setDemoState({
      orchestratorHighlight: true,
      orchestratorData: {
        ...getOrchestratorData(false),
        decisions_per_min: 24,
        response_time: 1.5,
        decision_volume: [8, 10, 12, 15, 18, 22, 24, 24, 22, 20, 18, 16]
      }
    });
    setShiftedBlock(1);

    const decision3: Decision = {
      id: Date.now() + 2,
      timestamp: new Date().toLocaleTimeString('en-GB'),
      agent: "Orchestrator",
      icon: "⚙️",
      decision: "Workload rescheduled to 03:00-08:00 (clean energy window)",
      outcome: "Success",
      impact: "£660 saved, 0.05 MtCO2 reduced"
    };
    setNewDecisions([decision3, decision2, decision1]);

    toast("⚙️ Orchestrator Decision", {
      description: "Workload optimally rescheduled to clean energy window",
    });

    // Second 35-45: Impact Update
    await new Promise(resolve => setTimeout(resolve, 10000));
    setActiveTab("impact");
    setDemoState({
      workloadHighlight: false,
      gridHighlight: false,
      orchestratorHighlight: false,
    });
    
    // Animate metrics smoothly
    const baseMetrics = getImpactMetrics(false);
    let currentCost = baseMetrics.cost_saved;
    let currentCarbon = baseMetrics.carbon_reduced;
    const targetCost = baseMetrics.cost_saved + 660;
    const targetCarbon = baseMetrics.carbon_reduced + 0.05;
    
    const animationSteps = 30;
    const costIncrement = (targetCost - currentCost) / animationSteps;
    const carbonIncrement = (targetCarbon - currentCarbon) / animationSteps;
    
    for (let i = 0; i < animationSteps; i++) {
      await new Promise(resolve => setTimeout(resolve, 50));
      currentCost += costIncrement;
      currentCarbon += carbonIncrement;
      setDemoMetrics({
        cost_saved: Math.round(currentCost),
        carbon_reduced: parseFloat(currentCarbon.toFixed(2)),
        uptime: 99.9
      });
    }

    toast("✓ Optimization Complete", {
      description: "£660 saved, 0.05 MtCO2 reduced",
    });

    // Reset after 3 seconds
    await new Promise(resolve => setTimeout(resolve, 3000));
    setActiveTab("agent");
    setIsDemo(false);
    setDemoState({});
    setNewDecisions([]);
    setShiftedBlock(null);
    setDemoMetrics({});
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <Sidebar isDemo={isDemo} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Navigation */}
        <nav className="bg-card border-b border-border shadow-sm sticky top-0 z-50 h-20">
          <div className="h-full px-8 flex items-center justify-between gap-8">
            {/* Logo - Fixed width */}
            <div className="flex items-center gap-2 w-[400px] flex-shrink-0">
              <div className="bg-primary text-primary-foreground p-2 rounded-lg">
                <Zap className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">GridFlex</h1>
                <p className="text-xs text-muted-foreground">Intelligent Compute-Energy Convergence</p>
              </div>
            </div>

            {/* Tabs - Centered */}
            <div className="flex items-center gap-1 bg-secondary rounded-lg p-1 flex-shrink-0">
              <button
                onClick={() => setActiveTab("agent")}
                className={`px-6 py-2 rounded-md font-medium transition-all whitespace-nowrap ${
                  activeTab === "agent"
                    ? "bg-card text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Agent Status
              </button>
              <button
                onClick={() => setActiveTab("optimization")}
                className={`px-6 py-2 rounded-md font-medium transition-all whitespace-nowrap ${
                  activeTab === "optimization"
                    ? "bg-card text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Optimization
              </button>
              <button
                onClick={() => setActiveTab("impact")}
                className={`px-6 py-2 rounded-md font-medium transition-all whitespace-nowrap ${
                  activeTab === "impact"
                    ? "bg-card text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Impact
              </button>
            </div>

            {/* Demo Button - Fixed position */}
            <div className="w-[200px] flex justify-end flex-shrink-0">
              <Button 
                onClick={runDemo} 
                disabled={isDemo}
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold whitespace-nowrap"
              >
                {isDemo ? "Demo Running..." : "Run Demo"}
              </Button>
            </div>
          </div>
        </nav>

        {/* Page Content */}
        <main className="flex-1 p-8">
          <div className="animate-fade-in">
            {activeTab === "agent" && <AgentStatus isDemo={isDemo} demoState={demoState} />}
            {activeTab === "optimization" && <Optimization isDemo={isDemo} newDecisions={newDecisions} shiftedBlock={shiftedBlock} />}
            {activeTab === "impact" && <Impact isDemo={isDemo} demoMetrics={demoMetrics} />}
          </div>
        </main>

        {/* Footer */}
        <footer className="bg-card border-t border-border py-4 px-8">
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>Built for DEG Hackathon 2025 | GridFlex Team | Meet Bhorania & Manan Suthar</span>
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors"
            >
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
              </svg>
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Dashboard;
