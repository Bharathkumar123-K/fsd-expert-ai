import React, { useState } from 'react';
import { 
  Bell, 
  AlertTriangle, 
  AlertCircle, 
  Info, 
  Search, 
  Filter, 
  ArrowRight,
  TrendingDown,
  Droplets,
  Calendar,
  MoreVertical,
  CheckCircle2,
  XCircle
} from 'lucide-react';
import { motion } from 'framer-motion';
import GlassCard from '../components/GlassCard';

const AlertsPage = () => {
  const [filter, setFilter] = useState('All');
  const [alerts, setAlerts] = useState([
    { id: 'AL-1029', type: 'Critical', source: 'SEN-105-C', message: 'Persistent flow anomaly detected in Basement 1.', timestamp: '2026-04-07 13:45:12', status: 'Active', category: 'Leak' },
    { id: 'AL-1030', type: 'Warning', source: 'SEN-042-B', message: 'PH level exceeding optimal range (7.82 pH).', timestamp: '2026-04-07 14:10:05', status: 'Pending', category: 'Quality' },
    { id: 'AL-1031', type: 'Info', source: 'System', message: 'Scheduled maintenance for South Wing pump completed.', timestamp: '2026-04-07 14:15:30', status: 'Resolved', category: 'Maintenance' },
    { id: 'AL-1032', type: 'Warning', source: 'SEN-209-D', message: 'Unusual spike in consumption detected in Block A Kitchen.', timestamp: '2026-04-07 14:20:10', status: 'Active', category: 'Usage' },
    { id: 'AL-1033', type: 'Critical', source: 'SEN-312-E', message: 'Communication loss detected with Irrigation Controller.', timestamp: '2026-04-07 14:21:45', status: 'Active', category: 'Connectivity' },
  ]);

  const filteredAlerts = alerts.filter(a => filter === 'All' || a.type === filter);

  const getAlertIcon = (type) => {
    switch (type) {
      case 'Critical': return <AlertCircle className="w-5 h-5 text-rose-500" />;
      case 'Warning': return <AlertTriangle className="w-5 h-5 text-amber-500" />;
      default: return <Info className="w-5 h-5 text-blue-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active': return 'bg-rose-500/10 text-rose-500 border-rose-500/20';
      case 'Pending': return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
      case 'Resolved': return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
      default: return 'bg-slate-500/10 text-slate-500 border-slate-500/20';
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
            <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
              Alert <span className="text-rose-500">Center</span>
            </h1>
            <p className="text-slate-500 dark:text-slate-400 font-medium font-sans">
              Critical system notifications and operational anomalies.
            </p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="flex items-center space-x-2 px-4 py-2 bg-emerald-500 text-white rounded-2xl font-bold text-sm shadow-lg shadow-emerald-500/20">
            <CheckCircle2 className="w-4 h-4" />
            <span>Mark All as Resolved</span>
          </button>
        </div>
      </header>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Active Alerts', count: 3, icon: AlertCircle, color: 'text-rose-500', bg: 'bg-rose-500/10' },
          { label: 'Pending Review', count: 1, icon: AlertTriangle, color: 'text-amber-500', bg: 'bg-amber-500/10' },
          { label: 'System Health', count: '98%', icon: TrendingDown, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
          { label: 'Recent Resolved', count: 24, icon: CheckCircle2, color: 'text-primary', bg: 'bg-primary/10' },
        ].map((stat, i) => (
          <GlassCard key={i} className="flex flex-col space-y-4 py-4">
            <div className={`p-3 w-10 h-10 rounded-xl flex items-center justify-center ${stat.bg} ${stat.color} shadow-sm group-hover:scale-110 transition-transform`}>
              <stat.icon className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</p>
              <h3 className="text-2xl font-black text-slate-800 dark:text-white mt-1">{stat.count}</h3>
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Control Bar */}
      <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-2 w-full lg:w-auto">
          {['All', 'Critical', 'Warning', 'Info'].map((t) => (
            <button 
              key={t}
              onClick={() => setFilter(t)}
              className={`px-4 py-2 text-xs font-black uppercase tracking-widest rounded-xl border transition-all ${
                filter === t 
                  ? 'bg-primary text-white border-primary shadow-lg shadow-primary/20 scale-105' 
                  : 'bg-white dark:bg-slate-900 border-border text-slate-500 dark:text-slate-400 hover:bg-slate-50'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="relative w-full lg:w-96 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-primary transition-colors" />
          <input 
            type="text" 
            placeholder="Search by ID or Category..."
            className="w-full pl-12 pr-4 py-3 bg-white dark:bg-slate-900/50 border border-border rounded-xl outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm font-medium"
          />
        </div>
      </div>

      {/* Alerts Timeline */}
      <div className="space-y-4">
         {filteredAlerts.length > 0 ? filteredAlerts.map((alert, i) => (
           <motion.div
             key={alert.id}
             initial={{ opacity: 0, x: -20 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ duration: 0.3, delay: i * 0.05 }}
           >
              <GlassCard className="!p-4 group">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                   <div className="flex items-start md:items-center space-x-4">
                      <div className={`p-4 rounded-2xl shadow-sm ${alert.type === 'Critical' ? 'bg-rose-500/10' : alert.type === 'Warning' ? 'bg-amber-500/10' : 'bg-blue-500/10'} group-hover:scale-110 transition-transform ring-2 ring-white dark:ring-slate-800`}>
                         {getAlertIcon(alert.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                         <div className="flex items-center space-x-2">
                           <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded border ${getStatusColor(alert.status)}`}>
                             {alert.status}
                           </span>
                           <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">
                             #{alert.id} • {alert.category}
                           </span>
                         </div>
                         <h3 className="text-sm font-black text-slate-800 dark:text-white mt-1 leading-tight group-hover:text-primary transition-colors">
                           {alert.message}
                         </h3>
                         <div className="flex items-center space-x-4 mt-2 font-medium">
                            <div className="flex items-center space-x-1.5 text-xs text-slate-500">
                               <Calendar className="w-3 h-3 text-slate-400" />
                               <span>{alert.timestamp}</span>
                            </div>
                            <div className="flex items-center space-x-1.5 text-xs text-slate-500">
                               <Droplets className="w-3 h-3 text-slate-400" />
                               <span>Source: <span className="text-primary font-bold">{alert.source}</span></span>
                            </div>
                         </div>
                      </div>
                   </div>
                   <div className="flex items-center justify-end space-x-2 border-t md:border-t-0 border-border/50 pt-3 md:pt-0">
                      <button className="flex-1 md:flex-none flex items-center justify-center space-x-2 px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-slate-200 transition-colors">
                         <Info className="w-3 h-3" />
                         <span>Details</span>
                      </button>
                      <button className="flex-1 md:flex-none flex items-center justify-center space-x-2 px-4 py-2 bg-primary text-white rounded-xl text-xs font-black uppercase tracking-widest shadow-lg shadow-primary/20 hover:scale-105 transition-transform active:scale-95">
                         <span>Acknowledge</span>
                         <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                      </button>
                      <button className="p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                   </div>
                </div>
              </GlassCard>
           </motion.div>
         )) : (
            <div className="flex flex-col items-center justify-center py-24 text-center">
               <div className="w-20 h-20 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-10 h-10 text-emerald-500 animate-pulse" />
               </div>
               <h3 className="text-xl font-black text-slate-800 dark:text-white uppercase tracking-tighter">Everything looks clear!</h3>
               <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 max-w-xs mx-auto font-medium">
                  There are no active alerts matching your filters. System health is optimal.
               </p>
               <button onClick={() => setFilter('All')} className="mt-6 text-primary font-black uppercase tracking-widest text-xs hover:underline underline-offset-4 transition-all">
                  Show all activity
               </button>
            </div>
         )}
      </div>

      <p className="text-center text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-widest mt-12 mb-8">
        Live telemetry event stream is encrypted and authenticated. 
      </p>
    </motion.div>
  );
};

export default AlertsPage;
