import { useState, useEffect } from "react";
import { Activity, Wifi, WifiOff } from "lucide-react";
import { testConnection, ConnectionStatus } from "@/services/api";

interface SidebarProps {
  isDemo: boolean;
}

export const Sidebar = ({ isDemo }: SidebarProps) => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [lastUpdated, setLastUpdated] = useState(2);
  const [connectionStatus, setConnectionStatus] = useState<ConnectionStatus>({ connected: false });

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

  useEffect(() => {
    const checkConnection = async () => {
      const status = await testConnection();
      setConnectionStatus(status);
    };

    checkConnection();
    const connectionTimer = setInterval(checkConnection, 30000);

    return () => clearInterval(connectionTimer);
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
            {connectionStatus.connected ? (
              <>
                <Wifi className="h-4 w-4 text-success" />
                <span className="text-sm font-semibold text-success">CONNECTED</span>
              </>
            ) : (
              <>
                <WifiOff className="h-4 w-4 text-destructive" />
                <span className="text-sm font-semibold text-destructive">DISCONNECTED</span>
              </>
            )}
          </div>
          {connectionStatus.connected && connectionStatus.latency && (
            <p className="text-xs text-muted-foreground">
              Latency: {connectionStatus.latency}ms
            </p>
          )}
          {connectionStatus.error && (
            <p className="text-xs text-destructive">{connectionStatus.error}</p>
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
