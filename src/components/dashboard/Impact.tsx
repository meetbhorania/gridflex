import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { TrendingUp, TrendingDown, CheckCircle2, Leaf } from "lucide-react";
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend } from "recharts";

interface ImpactProps {
  isDemo: boolean;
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

export const Impact = ({ isDemo }: ImpactProps) => {
  const [costSaved, setCostSaved] = useState(45230);
  const [carbonReduced, setCarbon] = useState(2.3);
  const [uptime, setUptime] = useState(99.9);

  useEffect(() => {
    if (!isDemo) return;

    const interval = setInterval(() => {
      setCostSaved((prev) => prev + Math.floor(Math.random() * 100));
      setCarbon((prev) => parseFloat((prev + Math.random() * 0.1).toFixed(1)));
    }, 2000);

    return () => clearInterval(interval);
  }, [isDemo]);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-foreground">Impact Dashboard</h2>

      {/* Hero Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6 hover:shadow-card-hover transition-all">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Cost Saved</p>
              <p className="text-4xl font-bold text-success">£{costSaved.toLocaleString()}</p>
            </div>
            <div className="p-3 bg-success-light rounded-lg">
              <TrendingUp className="h-6 w-6 text-success" />
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <TrendingUp className="h-4 w-4 text-success" />
            <span className="text-success font-medium">+15% vs last week</span>
          </div>
        </Card>

        <Card className="p-6 hover:shadow-card-hover transition-all">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Carbon Reduced</p>
              <p className="text-4xl font-bold text-success">{carbonReduced} <span className="text-xl">MtCO2</span></p>
            </div>
            <div className="p-3 bg-success-light rounded-lg">
              <Leaf className="h-6 w-6 text-success" />
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <TrendingDown className="h-4 w-4 text-success" />
            <span className="text-success font-medium">Equal to 500 cars off road</span>
          </div>
        </Card>

        <Card className="p-6 hover:shadow-card-hover transition-all">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm text-muted-foreground mb-1">System Uptime</p>
              <p className="text-4xl font-bold text-primary">{uptime}%</p>
            </div>
            <div className="p-3 bg-info-light rounded-lg">
              <CheckCircle2 className="h-6 w-6 text-primary" />
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <CheckCircle2 className="h-4 w-4 text-primary" />
            <span className="text-primary font-medium">Last 30 days</span>
          </div>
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
