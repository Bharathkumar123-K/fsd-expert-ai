import React, { useState } from 'react';
import { 
  FileText, 
  Download, 
  Share2, 
  Clock, 
  Calendar, 
  BarChart3, 
  PieChart as PieChartIcon, 
  TrendingUp, 
  TrendingDown,
  ArrowRight,
  Filter,
  CheckCircle2,
  Loader2,
  Trash2
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip as RechartsTooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { motion } from 'framer-motion';
import GlassCard from '../components/GlassCard';

const Reports = () => {
  const [generating, setGenerating] = useState(false);
  const [reports, setReports] = useState([
    { id: 'REP-2026-001', name: 'March 2026 Monthly Summary', date: '2026-04-01', size: '1.2 MB', type: 'PDF', category: 'Monthly' },
    { id: 'REP-2026-002', name: 'Week 13 Analysis', date: '2026-03-29', size: '420 KB', type: 'CSV', category: 'Weekly' },
    { id: 'REP-2026-003', name: 'Daily Consumption Log - Apr 06', date: '2026-04-06', size: '128 KB', type: 'PDF', category: 'Daily' },
    { id: 'REP-2026-004', name: 'Infrastructure Health Audit', date: '2026-03-15', size: '2.5 MB', type: 'PDF', category: 'Audit' },
  ]);

  const consumptionData = [
    { zone: 'Block A', value: 4500, color: '#0ea5e9' },
    { zone: 'Block B', value: 3200, color: '#38bdf8' },
    { zone: 'Sector C', value: 2800, color: '#22d3ee' },
    { zone: 'Grounds', value: 1950, color: '#00d1ff' },
  ];

  const COLORS = ['#0ea5e9', '#38bdf8', '#22d3ee', '#00d1ff'];

  const handleGenerate = () => {
    setGenerating(true);
    setTimeout(() => {
      const newReport = {
        id: `REP-2026-${Math.floor(Math.random() * 1000)}`,
        name: 'On-Demand System Snapshot',
        date: new Date().toISOString().split('T')[0],
        size: '512 KB',
        type: 'PDF',
        category: 'Instant'
      };
      setReports([newReport, ...reports]);
      setGenerating(false);
    }, 2000);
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
              Operational <span className="text-primary">Reports</span>
            </h1>
            <p className="text-slate-500 dark:text-slate-400 font-medium font-sans">
              Archive, generate, and analyze system-wide telemetry.
            </p>
        </div>
        <button 
          onClick={handleGenerate}
          disabled={generating}
          className="flex items-center space-x-2 px-6 py-3 bg-primary text-white rounded-2xl font-bold text-sm shadow-lg shadow-primary/20 hover:scale-105 transition-transform active:scale-95 disabled:opacity-70 group"
        >
          {generating ? <Loader2 className="w-5 h-5 animate-spin" /> : <FileText className="w-5 h-5 group-hover:rotate-12 transition-transform" />}
          <span>Generate New Report</span>
        </button>
      </header>

      {/* Summary Visuals */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <GlassCard 
          className="lg:col-span-2" 
          title="Consolidated Usage" 
          subtitle="Monthly Zone Analysis"
          action={<BarChart3 className="w-5 h-5 text-primary" />}
        >
           <div className="h-64 w-full mt-6">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={consumptionData} layout="vertical">
                  <XAxis type="number" hide />
                  <YAxis dataKey="zone" type="category" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                  <RechartsTooltip cursor={{fill: 'transparent'}} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                  <Bar dataKey="value" radius={[0, 8, 8, 0]} barSize={24}>
                    {consumptionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
           </div>
        </GlassCard>

        <GlassCard title="Resource Distribution" subtitle="System Allocation" action={<PieChartIcon className="w-5 h-5 text-accent" />}>
           <div className="h-64 w-full mt-6 relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={consumptionData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {consumptionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <RechartsTooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                 <p className="text-2xl font-black text-slate-800 dark:text-white">100%</p>
                 <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest leading-none mt-1">Audit Clear</p>
              </div>
           </div>
        </GlassCard>
      </div>

      {/* Reports Repository */}
      <GlassCard 
        title="Report Repository" 
        subtitle="Manage Generated Documents"
        action={
          <div className="flex items-center space-x-2">
            <button className="p-2 bg-slate-100 dark:bg-slate-800 rounded-xl hover:bg-slate-200 transition-colors">
               <Filter className="w-4 h-4 text-slate-500" />
            </button>
            <button className="p-2 bg-slate-100 dark:bg-slate-800 rounded-xl hover:bg-slate-200 transition-colors">
               <Calendar className="w-4 h-4 text-slate-500" />
            </button>
          </div>
        }
      >
        <div className="space-y-4">
           {reports.map((report, i) => (
             <motion.div
               key={report.id}
               initial={{ opacity: 0, y: 10 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 0.3, delay: i * 0.1 }}
               className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/30 border border-transparent hover:border-primary/20 hover:bg-white dark:hover:bg-slate-800 transition-all group"
             >
                <div className="flex items-center space-x-4 mb-4 sm:mb-0">
                   <div className="p-3 bg-white dark:bg-slate-900 rounded-2xl shadow-sm ring-1 ring-slate-200 dark:ring-slate-700 group-hover:scale-110 transition-transform">
                      <FileText className="w-6 h-6 text-primary" />
                   </div>
                   <div>
                      <div className="flex items-center space-x-2">
                        <span className="text-[10px] font-black text-primary uppercase tracking-widest">{report.category}</span>
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">#{report.id}</span>
                      </div>
                      <h3 className="text-sm font-black text-slate-800 dark:text-white mt-1">{report.name}</h3>
                      <div className="flex items-center space-x-3 mt-1 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                         <span className="flex items-center space-x-1"><Clock className="w-3 h-3" /> <span>{report.date}</span></span>
                         <span className="flex items-center space-x-1"><BarChart3 className="w-3 h-3" /> <span>{report.size}</span></span>
                         <span className="flex items-center space-x-1"><Share2 className="w-3 h-3" /> <span>{report.type} FORMAT</span></span>
                      </div>
                   </div>
                </div>
                <div className="flex items-center justify-end space-x-2">
                   <button className="flex-1 sm:flex-none flex items-center justify-center space-x-2 px-4 py-2 bg-white dark:bg-slate-900 border border-border text-slate-600 dark:text-slate-300 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-primary hover:text-white hover:border-primary transition-all">
                      <Download className="w-3.5 h-3.5" />
                      <span>Download</span>
                   </button>
                   <button className="p-2 text-slate-300 hover:text-rose-500 transition-colors">
                      <Trash2 className="w-4 h-4" />
                   </button>
                </div>
             </motion.div>
           ))}
        </div>

        <div className="mt-8 p-6 rounded-3xl bg-gradient-to-br from-primary/5 to-accent/5 border border-primary/10 flex flex-col md:flex-row items-center justify-between gap-6">
           <div className="flex items-center space-x-4">
              <div className="p-4 bg-white dark:bg-slate-950 rounded-2xl shadow-xl ring-4 ring-primary/10">
                 <Calendar className="w-8 h-8 text-primary" />
              </div>
              <div className="max-w-xs">
                 <p className="text-sm font-black text-slate-900 dark:text-white tracking-tight uppercase">Automatic Scheduling</p>
                 <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium">
                    Establish routine data exports directly to your executive email or cloud storage.
                 </p>
              </div>
           </div>
           <button className="px-6 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-950 rounded-xl text-xs font-black uppercase tracking-widest hover:opacity-90 transition-opacity flex items-center space-x-2 shadow-xl shadow-black/10">
              <span>Configure Scheduler</span>
              <ArrowRight className="w-4 h-4" />
           </button>
        </div>
      </GlassCard>

      <p className="text-center text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-widest mt-12 mb-8 font-sans">
        Report engine v4.2.1 | Data synchronization active | SOC2 Compliance Validated. 
      </p>
    </motion.div>
  );
};

export default Reports;
