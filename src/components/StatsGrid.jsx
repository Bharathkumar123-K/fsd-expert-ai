import React from 'react';
import { Droplet, Activity, CheckCircle, AlertTriangle, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';
import GlassCard from './GlassCard';

const StatCard = ({ title, value, icon: Icon, color, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, delay: index * 0.1 }}
  >
    <GlassCard className="flex items-center space-x-4">
      <div className={`p-4 rounded-2xl shadow-lg ring-4 ring-white dark:ring-slate-800 ${color}`}>
        <Icon className="w-6 h-6 text-white" />
      </div>
      <div>
        <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">{title}</p>
        <div className="flex items-baseline space-x-2">
          <h3 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">{value}</h3>
          <span className="text-[10px] font-bold text-green-500 flex items-center">
            <TrendingUp className="w-3 h-3 mr-0.5" />
            +2.4%
          </span>
        </div>
      </div>
    </GlassCard>
  </motion.div>
);

const StatsGrid = ({ totalConsumption, averageDaily, activeMeters, activeAlerts }) => {
  const stats = [
    { 
      title: "Total Consumption", 
      value: `${totalConsumption.toLocaleString()} Gal`, 
      icon: Droplet, 
      color: "bg-gradient-to-br from-blue-500 to-primary shadow-blue-500/20" 
    },
    { 
      title: "Average Daily", 
      value: `${averageDaily.toLocaleString()} Gal`, 
      icon: Activity, 
      color: "bg-gradient-to-br from-primary to-accent shadow-primary/20" 
    },
    { 
      title: "Active Sensors", 
      value: activeMeters, 
      icon: CheckCircle, 
      color: "bg-gradient-to-br from-emerald-500 to-teal-400 shadow-emerald-500/20" 
    },
    { 
      title: "Active Alerts", 
      value: activeAlerts, 
      icon: AlertTriangle, 
      color: activeAlerts > 0 
        ? "bg-gradient-to-br from-rose-500 to-orange-400 shadow-rose-500/20" 
        : "bg-gradient-to-br from-slate-400 to-slate-500 shadow-slate-400/20" 
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {stats.map((stat, i) => (
        <StatCard key={stat.title} {...stat} index={i} />
      ))}
    </div>
  );
};

export default StatsGrid;

