import React, { useState, useEffect } from 'react';
import { 
  Activity, 
  Droplets, 
  Thermometer, 
  Wind, 
  Zap, 
  RefreshCw,
  TrendingDown,
  TrendingUp,
  AlertTriangle
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts';
import { motion } from 'framer-motion';
import GlassCard from '../components/GlassCard';

const Gauge = ({ value, min, max, label, unit, color }) => {
  const percentage = ((value - min) / (max - min)) * 100;
  
  return (
    <div className="flex flex-col items-center">
      <div className="relative w-32 h-32">
        <svg className="w-full h-full -rotate-90">
          <circle cx="64" cy="64" r="54" fill="transparent" stroke="currentColor" strokeWidth="8" className="text-slate-100 dark:text-slate-800" />
          <circle 
            cx="64" cy="64" r="54" 
            fill="transparent" 
            stroke="currentColor" 
            strokeWidth="10" 
            strokeDasharray="339.3" 
            strokeDashoffset={339.3 - (339.3 * percentage) / 100} 
            className={`${color} transition-all duration-1000 ease-out`}
            strokeLinecap="round" 
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-black text-slate-800 dark:text-white leading-none">{value}</span>
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1">{unit}</span>
        </div>
      </div>
      <p className="mt-3 text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-tight">{label}</p>
    </div>
  );
};

const Monitoring = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lastRefresh, setLastRefresh] = useState(new Date());

  const generateMockData = () => {
    return Array.from({ length: 24 }, (_, i) => ({
      time: `${i}:00`,
      ph: (7 + Math.random() * 0.5 - 0.25).toFixed(2),
      turbidity: (2 + Math.random() * 1.5).toFixed(2),
      temp: (22 + Math.random() * 3).toFixed(1),
    }));
  };

  useEffect(() => {
    const fetchData = () => {
      setData(generateMockData());
      setLoading(false);
      setLastRefresh(new Date());
    };
    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
            <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
              Real-time <span className="text-primary">Monitoring</span>
            </h1>
            <p className="text-slate-500 dark:text-slate-400 font-medium">
              Live telemetry stream from network sensors.
            </p>
        </div>
        <div className="flex items-center space-x-3">
          <p className="text-xs font-bold text-slate-400 hidden sm:block uppercase tracking-widest">
            Last Update: {lastRefresh.toLocaleTimeString()}
          </p>
          <button className="flex items-center space-x-2 px-4 py-2 bg-primary text-white rounded-2xl font-bold text-sm shadow-lg shadow-primary/20 hover:scale-105 transition-transform active:scale-95">
            <RefreshCw className="w-4 h-4" />
            <span>Force Sync</span>
          </button>
        </div>
      </header>

      {/* Gauges Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <GlassCard className="flex justify-center py-8">
           <Gauge value={7.2} min={0} max={14} label="pH Level" unit="pH" color="text-teal-500" />
        </GlassCard>
        <GlassCard className="flex justify-center py-8">
           <Gauge value={2.4} min={0} max={10} label="Turbidity" unit="NTU" color="text-primary" />
        </GlassCard>
        <GlassCard className="flex justify-center py-8">
           <Gauge value={24.5} min={0} max={50} label="Temperature" unit="°C" color="text-orange-500" />
        </GlassCard>
        <GlassCard className="flex justify-center py-8">
           <Gauge value={120} min={0} max={300} label="Flow Rate" unit="L/min" color="text-indigo-500" />
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* pH Stability Chart */}
        <GlassCard title="Water Quality Analysis" subtitle="24 Hour Trends" action={<Activity className="w-5 h-5 text-primary" />}>
          <div className="h-80 w-full mt-6">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorPh" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#0ea5e9" strokeOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="time" stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} domain={[6, 8]} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  itemStyle={{ fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="ph" stroke="#0ea5e9" strokeWidth={3} fillOpacity={1} fill="url(#colorPh)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        {/* Temperature & Turbidity */}
        <GlassCard title="Turbidity Fluctuations" subtitle="Live Stream" action={<Wind className="w-5 h-5 text-accent" />}>
           <div className="h-80 w-full mt-6">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="time" stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="turbidity" fill="#00d1ff" radius={[4, 4, 0, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </div>

      {/* Critical Monitoring Logs */}
      <GlassCard title="System Diagnostics" subtitle="Anomalies & Health">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-border">
                <th className="py-4 px-2 text-xs font-black text-slate-400 uppercase tracking-widest">Sensor ID</th>
                <th className="py-4 px-2 text-xs font-black text-slate-400 uppercase tracking-widest">Metric</th>
                <th className="py-4 px-2 text-xs font-black text-slate-400 uppercase tracking-widest">Reading</th>
                <th className="py-4 px-2 text-xs font-black text-slate-400 uppercase tracking-widest">Status</th>
                <th className="py-4 px-2 text-xs font-black text-slate-400 uppercase tracking-widest">Action</th>
              </tr>
            </thead>
            <tbody>
              {[
                { id: 'SN-001-A', metric: 'pH Level', value: '7.21', status: 'Optimal', color: 'text-emerald-500' },
                { id: 'SN-042-B', metric: 'Turbidity', value: '2.4 NTU', status: 'Caution', color: 'text-amber-500' },
                { id: 'SN-099-Z', metric: 'Temperature', value: '24.5 °C', status: 'Optimal', color: 'text-emerald-500' },
                { id: 'SN-201-P', metric: 'Flow Rate', value: '0.0 L/min', status: 'Critical', color: 'text-rose-500' },
              ].map((row, i) => (
                <tr key={i} className="border-b border-border/50 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <td className="py-4 px-2 text-sm font-bold text-slate-800 dark:text-slate-200">{row.id}</td>
                  <td className="py-4 px-2 text-sm text-slate-500 dark:text-slate-400">{row.metric}</td>
                  <td className="py-4 px-2 text-sm font-black text-slate-800 dark:text-slate-200">{row.value}</td>
                  <td className="py-4 px-2">
                    <span className={`text-[10px] font-black uppercase px-2 py-1 rounded-md bg-opacity-10 border ${row.color} bg-current border-current`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="py-4 px-2">
                    <button className="text-xs font-bold text-primary hover:underline underline-offset-4">Recalibrate</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </motion.div>
  );
};

export default Monitoring;
