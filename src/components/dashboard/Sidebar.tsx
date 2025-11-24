import { useState, useEffect } from "react";
import { Activity, Wifi, WifiOff, Loader2 } from "lucide-react";

interface SidebarProps {
  isDemo: boolean;
  connectionState?: "connecting" | "connected" | "disconnected";
}

export const Sidebar = ({ isDemo, connectionState = "disconnected" }: SidebarProps) => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [lastUpdated, setLastUpdated] = useState(2);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const updateTimer = setInterval(() => {
      setLastUpdated((prev) => (prev >= 60 ? 2 : prev + 1));
    }, 5000);

    return () => clearInterval(updateTimer);
  }, []);

  const activeAgents = isDemo ? Math.floor(Math.random() * 2) + 3 : 3;

  return (
    <aside className="w-64 bg-secondary border-r border-border flex flex-col p-6">
      {/* Live Clock */}
      <div className="mb-8">
        <p className="text-sm text-muted-foreground mb-1">Current Time</p>
        <p className="text-2xl font-bold text-foreground tabular-nums">
          {currentTime.toLocaleTimeString('en-US', { hour12: false })}
        </p>
        <p className="text-xs text-muted-foreground">
          {currentTime.toLocaleDateString('en-US', { 
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
          })}
        </p>
      </div>

      {/* Backend Connection */}
      <div className="mb-8">
        <p className="text-sm text-muted-foreground mb-3">Backend Status</p>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            {connectionState === "connected" ? (
              <>
                <Wifi className="h-4 w-4 text-success" />
                <span className="text-sm font-semibold text-success">CONNECTED</span>
              </>
            ) : connectionState === "connecting" ? (
              <>
                <Loader2 className="h-4 w-4 text-warning animate-spin" />
                <span className="text-sm font-semibold text-warning">CONNECTING...</span>
              </>
            ) : (
              <>
                <WifiOff className="h-4 w-4 text-destructive" />
                <span className="text-sm font-semibold text-destructive">DISCONNECTED</span>
              </>
            )}
          </div>
          {connectionState === "connecting" && (
            <p className="text-xs text-muted-foreground">
              Backend starting up...
            </p>
          )}
        </div>
      </div>

      {/* System Status */}
      <div className="mb-8">
        <p className="text-sm text-muted-foreground mb-3">System Status</p>
        <div className="flex items-center gap-2">
          <div className="relative">
            <div className="w-3 h-3 bg-success rounded-full"></div>
            <div className="absolute inset-0 w-3 h-3 bg-success rounded-full animate-ping opacity-75"></div>
          </div>
          <span className="text-sm font-semibold text-success">OPERATIONAL</span>
        </div>
      </div>

      {/* Active Agents */}
      <div className="mb-8">
        <p className="text-sm text-muted-foreground mb-2">Active Agents</p>
        <div className="flex items-baseline gap-2">
          <p className="text-5xl font-bold text-foreground">{activeAgents}</p>
          <Activity className="h-6 w-6 text-primary" />
        </div>
      </div>

      {/* Beckn Integration */}
      <div className="mb-8 p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-lg">
        <p className="text-sm text-muted-foreground mb-3">Beckn Integration</p>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
            <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">✓ Active</span>
          </div>
          <p className="text-xs text-muted-foreground">
            <span className="font-medium">8 energy windows</span> discovered
          </p>
          <div className="mt-2 pt-2 border-t border-emerald-500/20">
            <p className="text-xs text-muted-foreground">Optimal Window:</p>
            <p className="text-sm font-semibold text-foreground">Glasgow Afternoon</p>
            <p className="text-xs text-emerald-600">95g CO2/kWh | £0.06/kWh</p>
          </div>
        </div>
      </div>

      {/* Spacer */}
      <div className="flex-1"></div>

      {/* Last Updated */}
      <div className="mt-auto pt-6 border-t border-border">
        <p className="text-xs text-muted-foreground">
          Last Updated: <span className="font-medium">{lastUpdated} sec ago</span>
        </p>
      </div>
    </aside>
  );
};
