import React, { useState, useEffect, useContext } from 'react';
import { 
  Zap, 
  Map as MapIcon, 
  ChevronRight, 
  AlertCircle, 
  Waves,
  BrainCircuit,
  TrendingDown
} from 'lucide-react';
import api from '../services/api';
import StatsGrid from '../components/StatsGrid';
import UsageChart from '../components/UsageChart';
import { AuthContext } from '../context/AuthContext';
import GlassCard from '../components/GlassCard';
import { motion } from 'framer-motion';

const DashboardOverview = () => {
  const { user } = useContext(AuthContext);
  
  const [alerts, setAlerts] = useState([]);
  const [stats, setStats] = useState({
    total: 12450,
    average: 415,
    activeMeters: 48,
    activeAlerts: 0
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const alertRes = await api.get('/alerts');
        setAlerts(alertRes.data);
        setStats(prev => ({ 
          ...prev, 
          activeAlerts: alertRes.data.length 
        }));
      } catch (err) {
        setAlerts([{ meterId: 'MTR-SI-992', type: 'Anomaly', gallonsUsed: 520, timestamp: new Date() }]);
        setStats(prev => ({ ...prev, activeAlerts: 1 }));
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 30000);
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
              Facility <span className="text-primary">Overview</span>
            </h1>
            <p className="text-slate-500 dark:text-slate-400 font-medium">
              Real-time intelligence for SECE Smart Building Complex.
            </p>
        </div>
        <div className="flex items-center space-x-3">
          <div className="px-4 py-2 bg-emerald-500/10 text-emerald-500 rounded-2xl border border-emerald-500/20 flex items-center space-x-2 animate-pulse">
            <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
            <span className="text-xs font-bold uppercase tracking-wider">System Live</span>
          </div>
          <button className="p-2.5 bg-white dark:bg-slate-900 rounded-2xl border border-border hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shadow-sm">
             <Zap className="w-5 h-5 text-primary" />
          </button>
        </div>
      </header>

      {/* Stats Quick View */}
      <StatsGrid 
        totalConsumption={stats.total} 
        averageDaily={stats.average} 
        activeMeters={stats.activeMeters} 
        activeAlerts={stats.activeAlerts} 
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Analytics Chart */}
        <div className="lg:col-span-2">
          <UsageChart />
        </div>

        {/* AI Prediction Insights */}
        <div className="space-y-6">
          <GlassCard 
            title="AI Insights" 
            subtitle="Predictive Analytics"
            action={<BrainCircuit className="w-5 h-5 text-primary animate-pulse" />}
          >
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-primary/5 border border-primary/10">
                <div className="flex items-start space-x-3">
                  <TrendingDown className="w-5 h-5 text-primary mt-1" />
                  <div>
                    <p className="text-sm font-bold text-slate-800 dark:text-slate-200">Usage Optimization</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      Based on last week's data, we predict a **15% reduction** in night-time consumption if sector A2 valves are optimized.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="p-4 rounded-2xl bg-amber-500/5 border border-amber-500/10">
                <div className="flex items-start space-x-3">
                  <AlertCircle className="w-5 h-5 text-amber-500 mt-1" />
                  <div>
                    <p className="text-sm font-bold text-slate-800 dark:text-slate-200">Anomaly Warning</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      Irregular flow detected in Basement Area 3. High probability of a micro-leak (82% confidence).
                    </p>
                  </div>
                </div>
              </div>

              <button className="w-full py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl font-bold text-sm hover:opacity-90 transition-opacity flex items-center justify-center space-x-2">
                <span>View Full Analysis</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </GlassCard>

          {/* Alert Ticker */}
          <GlassCard title="Recent Activity" subtitle="Live Feed">
            <div className="space-y-4">
              {alerts.slice(0, 3).map((alert, i) => (
                <div key={i} className="flex items-center space-x-3 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors border border-transparent hover:border-slate-100 dark:hover:border-slate-800">
                  <div className={`p-2 rounded-lg ${alert.type === 'Anomaly' ? 'bg-rose-100 text-rose-500' : 'bg-blue-100 text-blue-500'}`}>
                    <AlertCircle className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">{alert.meterId}</p>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400">{alert.type} • {alert.gallonsUsed} Gal</p>
                  </div>
                  <span className="text-[10px] text-slate-400 whitespace-nowrap font-medium">Just now</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>

      {/* Bottom Section: Map & Global Status */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <GlassCard 
          className="lg:col-span-3 min-h-[400px] relative overflow-hidden"
          title="Interactive Sensor Map"
          subtitle="Real-time locations"
          action={<MapIcon className="w-5 h-5 text-primary" />}
        >
          <div className="absolute inset-0 bg-slate-100 dark:bg-slate-800/50 flex items-center justify-center">
            <div className="relative w-full h-full p-8 flex items-center justify-center">
               <Waves className="absolute w-64 h-64 text-primary/5 animate-pulse-slow" />
               <div className="text-center z-10">
                 <div className="w-16 h-16 bg-white dark:bg-slate-900 rounded-full shadow-2xl flex items-center justify-center mx-auto mb-4 border-2 border-primary animate-bounce">
                    <MapIcon className="w-8 h-8 text-primary" />
                 </div>
                 <p className="font-black text-slate-800 dark:text-white uppercase tracking-tighter text-xl">Spatial Analysis Interface</p>
                 <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xs mx-auto mt-2 font-medium">
                   Interactive topography of sensors is being synchronized with live telemetry. 
                 </p>
                 <button className="mt-6 px-6 py-2 bg-primary text-white rounded-xl font-bold text-sm shadow-lg shadow-primary/20">
                   Enter Map View
                 </button>
               </div>
               
               {/* Decorative Sensor Points */}
               <div className="absolute top-1/4 left-1/3 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white dark:border-slate-900 animate-ping"></div>
               <div className="absolute bottom-1/4 right-1/4 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white dark:border-slate-900 animate-ping" style={{animationDelay: '1s'}}></div>
               <div className="absolute top-1/2 left-3/4 w-3 h-3 bg-rose-500 rounded-full border-2 border-white dark:border-slate-900 animate-ping" style={{animationDelay: '0.5s'}}></div>
            </div>
          </div>
        </GlassCard>

        <div className="space-y-6">
           <GlassCard title="Global Health" subtitle="Facility Status">
              <div className="flex flex-col items-center justify-center py-6 text-center">
                <div className="relative w-32 h-32 flex items-center justify-center">
                  <svg className="w-full h-full -rotate-90">
                    <circle cx="64" cy="64" r="58" fill="transparent" stroke="currentColor" strokeWidth="12" className="text-slate-100 dark:text-slate-800" />
                    <circle cx="64" cy="64" r="58" fill="transparent" stroke="currentColor" strokeWidth="12" strokeDasharray="364.4" strokeDashoffset="36.4" className="text-primary" strokeLinecap="round" />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-3xl font-black text-slate-900 dark:text-white">90%</span>
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest leading-none">Optimal</span>
                  </div>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-6 font-medium">
                  Resource efficiency is operating within 
                  <span className="text-primary font-bold"> ideal parameters</span> for the current shift.
                </p>
              </div>
           </GlassCard>
        </div>
      </div>
    </motion.div>
  );
};

export default DashboardOverview;

