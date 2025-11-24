import { useState, useEffect } from "react";
import { Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AgentStatus } from "@/components/dashboard/AgentStatus";
import { Optimization } from "@/components/dashboard/Optimization";
import { Impact } from "@/components/dashboard/Impact";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { toast } from "sonner";

type Tab = "agent" | "optimization" | "impact";

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState<Tab>("agent");
  const [isDemo, setIsDemo] = useState(false);

  const runDemo = async () => {
    setIsDemo(true);
    toast.info("Demo started", { description: "Watch the agents optimize workloads in real-time" });
    
    // Simulate demo sequence
    setTimeout(() => {
      toast.success("Workload deferred", { description: "Training job moved to low-carbon window" });
    }, 3000);
    
    setTimeout(() => {
      toast.success("Cost optimized", { description: "£45 saved by shifting compute" });
    }, 8000);
    
    setTimeout(() => {
      toast.success("Carbon reduced", { description: "180kg CO2 emissions avoided" });
    }, 15000);
    
    setTimeout(() => {
      setActiveTab("impact");
      toast.success("Demo complete", { description: "Check the Impact tab for results" });
      setIsDemo(false);
    }, 20000);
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
            {activeTab === "agent" && <AgentStatus isDemo={isDemo} />}
            {activeTab === "optimization" && <Optimization isDemo={isDemo} />}
            {activeTab === "impact" && <Impact isDemo={isDemo} />}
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
