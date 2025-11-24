import { useState, useEffect } from "react";
import { TrendingUp, TrendingDown, CheckCircle2, Leaf } from "lucide-react";
import { Card } from "@/components/ui/card";
import { BarChart, Bar, AreaChart, Area, PieChart, Pie, Cell, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend } from "recharts";
import { getImpactMetrics } from "@/services/mockData";

interface ImpactProps {
  isDemo: boolean;
  demoMetrics?: {
    cost_saved?: number;
    carbon_reduced?: number;
    uptime?: number;
  };
}

const costData = Array.from({ length: 7 }, (_, i) => ({
  day: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i],
  savings: Math.floor(Math.random() * 2000) + 5000,
}));

const carbonData = Array.from({ length: 24 }, (_, i) => ({
  hour: `${i}:00`,
  intensity: Math.floor(Math.random() * 200) + 50,
}));

const workloadDistribution = [
  { name: 'Training', value: 40, color: '#2563EB' },
  { name: 'Inference', value: 30, color: '#10B981' },
  { name: 'Batch', value: 20, color: '#F59E0B' },
  { name: 'Real-time', value: 10, color: '#6B7280' },
];

const energyData = Array.from({ length: 24 }, (_, i) => ({
  hour: `${i}:00`,
  renewable: Math.floor(Math.random() * 40) + 20,
  grid: Math.floor(Math.random() * 30) + 10,
}));

export const Impact = ({ isDemo, demoMetrics }: ImpactProps) => {
  const baseMetrics = getImpactMetrics(false);
  const [costSaved, setCostSaved] = useState(baseMetrics.cost_saved);
  const [carbonReduced, setCarbonReduced] = useState(baseMetrics.carbon_reduced);
  const [uptime, setUptime] = useState(baseMetrics.uptime);

  useEffect(() => {
    if (demoMetrics?.cost_saved !== undefined) {
      setCostSaved(demoMetrics.cost_saved);
    }
    if (demoMetrics?.carbon_reduced !== undefined) {
      setCarbonReduced(demoMetrics.carbon_reduced);
    }
    if (demoMetrics?.uptime !== undefined) {
      setUptime(demoMetrics.uptime);
    }
  }, [demoMetrics]);

  useEffect(() => {
    if (isDemo && !demoMetrics) {
      const interval = setInterval(() => {
        const metrics = getImpactMetrics(true);
        setCostSaved(metrics.cost_saved);
        setCarbonReduced(metrics.carbon_reduced);
        setUptime(metrics.uptime);
      }, 5000);

      return () => clearInterval(interval);
    }
  }, [isDemo, demoMetrics]);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-foreground">Impact Dashboard</h2>

      {/* Hero Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6 bg-gradient-to-br from-blue-500/10 to-blue-600/10 border-blue-500/20 hover:shadow-lg transition-all duration-500">
          <div className="flex items-center gap-3 mb-2">
            <TrendingUp className="h-5 w-5 text-blue-500" />
            <h3 className="text-sm font-medium text-muted-foreground">Cost Saved</h3>
          </div>
          <p className="text-3xl font-bold text-foreground transition-all duration-500">£{costSaved.toLocaleString()}</p>
          <p className="text-xs text-muted-foreground mt-1">Since deployment</p>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-green-500/10 to-green-600/10 border-green-500/20 hover:shadow-lg transition-all duration-500">
          <div className="flex items-center gap-3 mb-2">
            <Leaf className="h-5 w-5 text-green-500" />
            <h3 className="text-sm font-medium text-muted-foreground">Carbon Reduced</h3>
          </div>
          <p className="text-3xl font-bold text-foreground transition-all duration-500">{carbonReduced.toFixed(2)} MtCO2</p>
          <p className="text-xs text-muted-foreground mt-1">Equivalent to 500k trees</p>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-purple-500/10 to-purple-600/10 border-purple-500/20 hover:shadow-lg transition-all duration-500">
          <div className="flex items-center gap-3 mb-2">
            <CheckCircle2 className="h-5 w-5 text-purple-500" />
            <h3 className="text-sm font-medium text-muted-foreground">System Uptime</h3>
          </div>
          <p className="text-3xl font-bold text-foreground transition-all duration-500">{uptime.toFixed(1)}%</p>
          <p className="text-xs text-muted-foreground mt-1">Last 30 days</p>
        </Card>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Cost Savings Trend */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Cost Savings Trend (7 Days)</h3>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={costData}>
              <defs>
                <linearGradient id="costGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="day" stroke="#6B7280" fontSize={12} />
              <YAxis stroke="#6B7280" fontSize={12} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px'
                }}
              />
              <Area 
                type="monotone" 
                dataKey="savings" 
                stroke="#10B981" 
                strokeWidth={2}
                fill="url(#costGradient)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        {/* Carbon Intensity */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Carbon Intensity by Hour (Today)</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={carbonData} layout="vertical">
              <XAxis type="number" stroke="#6B7280" fontSize={12} />
              <YAxis type="category" dataKey="hour" stroke="#6B7280" fontSize={10} width={40} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px'
                }}
              />
              <Bar dataKey="intensity" radius={[0, 4, 4, 0]}>
                {carbonData.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={entry.intensity > 150 ? '#F59E0B' : entry.intensity > 100 ? '#10B981' : '#2563EB'} 
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Workload Distribution */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Workload Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={workloadDistribution}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={5}
                dataKey="value"
              >
                {workloadDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px'
                }}
              />
              <Legend 
                verticalAlign="bottom" 
                height={36}
                formatter={(value, entry: any) => `${value} (${entry.payload.value}%)`}
              />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        {/* Energy Usage Pattern */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Energy Usage Pattern (24h)</h3>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={energyData}>
              <defs>
                <linearGradient id="renewableGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.5}/>
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0.1}/>
                </linearGradient>
                <linearGradient id="gridGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6B7280" stopOpacity={0.5}/>
                  <stop offset="95%" stopColor="#6B7280" stopOpacity={0.1}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="hour" stroke="#6B7280" fontSize={12} />
              <YAxis stroke="#6B7280" fontSize={12} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px'
                }}
              />
              <Legend />
              <Area 
                type="monotone" 
                dataKey="renewable" 
                stackId="1"
                stroke="#10B981" 
                fill="url(#renewableGradient)" 
                name="Renewable"
              />
              <Area 
                type="monotone" 
                dataKey="grid" 
                stackId="1"
                stroke="#6B7280" 
                fill="url(#gridGradient)" 
                name="Grid"
              />
            </AreaChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  );
};
