import React, { useState, useContext } from 'react';
import { 
  User, 
  Settings as SettingsIcon, 
  Bell, 
  Shield, 
  Globe, 
  Cpu, 
  Droplets, 
  Camera, 
  Save, 
  Smartphone,
  Mail,
  Lock,
  ChevronRight,
  Database,
  Cloud,
  FileCode
} from 'lucide-react';
import { motion } from 'framer-motion';
import { AuthContext } from '../context/AuthContext';
import GlassCard from '../components/GlassCard';

const Settings = () => {
  const { user } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState('Profile');
  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    sms: true,
    anomaly: true,
    leak: true,
    weekly: false
  });

  const tabs = [
    { name: 'Profile', icon: User },
    { name: 'Notifications', icon: Bell },
    { name: 'System', icon: SettingsIcon },
    { name: 'Security', icon: Shield },
    { name: 'Integrations', icon: Cloud },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
            <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
              Settings & <span className="text-primary">Config</span>
            </h1>
            <p className="text-slate-500 dark:text-slate-400 font-medium font-sans">
              Control your experience and system preferences.
            </p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="flex items-center space-x-2 px-6 py-3 bg-primary text-white rounded-2xl font-bold text-sm shadow-lg shadow-primary/20 hover:scale-105 transition-transform active:scale-95 group">
            <Save className="w-5 h-5" />
            <span>Save All Changes</span>
          </button>
        </div>
      </header>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Tabs */}
        <aside className="w-full lg:w-72 space-y-2">
           {tabs.map((tab) => (
             <button
               key={tab.name}
               onClick={() => setActiveTab(tab.name)}
               className={`w-full flex items-center justify-between px-6 py-4 rounded-2xl transition-all duration-300 font-bold text-sm group ${
                 activeTab === tab.name 
                   ? 'bg-primary text-white shadow-lg shadow-primary/20 scale-105 z-10' 
                   : 'bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400 hover:bg-slate-50 hover:text-primary border border-transparent'
               }`}
             >
               <div className="flex items-center space-x-3">
                 <tab.icon className={`w-5 h-5 transition-transform group-hover:scale-110 ${activeTab === tab.name ? 'text-white' : 'text-slate-400 group-hover:text-primary'}`} />
                 <span>{tab.name}</span>
               </div>
               <ChevronRight className={`w-4 h-4 transition-transform ${activeTab === tab.name ? 'translate-x-1 opacity-100' : 'opacity-0 -translate-x-2'}`} />
             </button>
           ))}

           <div className="mt-8 p-6 rounded-3xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <div className="flex items-center space-x-3 mb-4">
                 <div className="p-2 bg-emerald-500/10 rounded-xl">
                    <Database className="w-5 h-5 text-emerald-500" />
                 </div>
                 <p className="text-xs font-black text-slate-800 dark:text-white uppercase tracking-widest">Plan Details</p>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">HydroWatch Enterprise Tier</p>
              <div className="mt-4 w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                 <div className="h-full bg-emerald-500 w-3/4"></div>
              </div>
              <p className="text-[10px] text-slate-400 font-bold mt-2 uppercase tracking-widest">75 / 100 Nodes Active</p>
           </div>
        </aside>

        {/* Content Area */}
        <main className="flex-1 space-y-8">
           {activeTab === 'Profile' && (
             <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                <GlassCard title="User Information" subtitle="Public Profile">
                   <div className="flex flex-col sm:flex-row items-center gap-8 py-4">
                      <div className="relative group">
                         <div className="w-24 h-24 rounded-3xl bg-primary/10 flex items-center justify-center ring-4 ring-white dark:ring-slate-800 shadow-xl overflow-hidden">
                            <User className="w-12 h-12 text-primary group-hover:scale-110 transition-transform" />
                         </div>
                         <button className="absolute -bottom-2 -right-2 p-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl shadow-lg border-2 border-white dark:border-slate-900 scale-90 sm:scale-100">
                            <Camera className="w-4 h-4" />
                         </button>
                      </div>
                      <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
                         <div className="space-y-2">
                            <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1 inline-flex items-center space-x-2">
                               <User className="w-3 h-3" /> <span>Full Name</span>
                            </label>
                            <input type="text" defaultValue={user?.name || 'Admin'} className="w-full px-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl focus:ring-2 focus:ring-primary/20 outline-none transition-all font-bold text-sm" />
                         </div>
                         <div className="space-y-2">
                            <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1 inline-flex items-center space-x-2">
                               <Mail className="w-3 h-3" /> <span>Email Address</span>
                            </label>
                            <input type="email" defaultValue={user?.email || 'admin@hydrowatch.com'} className="w-full px-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl focus:ring-2 focus:ring-primary/20 outline-none transition-all font-bold text-sm" />
                         </div>
                         <div className="space-y-2">
                            <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1 inline-flex items-center space-x-2">
                               <Smartphone className="w-3 h-3" /> <span>Contact Number</span>
                            </label>
                            <input type="tel" defaultValue="+1 (555) 0123" className="w-full px-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl focus:ring-2 focus:ring-primary/20 outline-none transition-all font-bold text-sm" />
                         </div>
                         <div className="space-y-2">
                            <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1 inline-flex items-center space-x-2">
                               <Globe className="w-3 h-3" /> <span>System Role</span>
                            </label>
                            <div className="w-full px-4 py-3 bg-slate-100 dark:bg-slate-800 rounded-xl font-black text-xs text-primary uppercase tracking-widest flex items-center justify-between">
                              <span>Facility Administrator</span>
                              <Shield className="w-3.5 h-3.5" />
                            </div>
                         </div>
                      </div>
                   </div>
                </GlassCard>

                <GlassCard title="Security Preferences" subtitle="Auth & Encryption">
                   <div className="space-y-4 py-4">
                      <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/30">
                         <div className="flex items-center space-x-4 text-xs font-bold font-sans">
                            <div className="p-2 bg-white dark:bg-slate-950 rounded-xl shadow-sm"><Lock className="w-4 h-4 text-slate-400" /></div>
                            <div>
                               <p className="text-slate-800 dark:text-white uppercase tracking-widest">Update Password</p>
                               <p className="text-slate-500 dark:text-slate-400 font-medium">Last changed 3 months ago</p>
                            </div>
                         </div>
                         <button className="px-4 py-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl text-[10px] font-black uppercase tracking-widest">Change</button>
                      </div>
                      <div className="flex items-center justify-between p-4 rounded-2xl bg-emerald-500/5 border border-emerald-500/10">
                         <div className="flex items-center space-x-4">
                            <div className="p-3 bg-emerald-500 text-white rounded-xl shadow-lg ring-4 ring-emerald-500/10"><Smartphone className="w-5 h-5 font-bold" /></div>
                            <div>
                               <p className="text-xs font-black text-slate-800 dark:text-white uppercase tracking-widest">2-Factor Authentication</p>
                               <p className="text-xs text-emerald-600 dark:text-emerald-400 font-bold">Enabled & Verified</p>
                            </div>
                         </div>
                         <button className="px-4 py-2 text-rose-500 bg-rose-500/5 rounded-xl text-[10px] font-black uppercase tracking-widest">Disable</button>
                      </div>
                   </div>
                </GlassCard>
             </motion.div>
           )}

           {activeTab === 'Notifications' && (
             <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                <GlassCard title="System Alerts" subtitle="Push & Channel Hub">
                   <div className="space-y-6 py-4">
                      {[
                        { key: 'anomaly', label: 'Anomaly Detection', desc: 'Notify instantly when consumption exceeds baseline.' },
                        { key: 'leak', label: 'Leak Identification', desc: 'Critical alerts for potential pipe bursts or micro-leaks.' },
                        { key: 'weekly', label: 'Weekly Performance Summaries', desc: 'Every Monday automated report analysis.' },
                      ].map((item) => (
                        <div key={item.key} className="flex items-center justify-between group">
                           <div className="max-w-md">
                              <p className="text-sm font-black text-slate-800 dark:text-white tracking-tight leading-none mb-1 uppercase tracking-widest">{item.label}</p>
                              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">{item.desc}</p>
                           </div>
                           <button 
                             onClick={() => setNotifications({...notifications, [item.key]: !notifications[item.key]})}
                             className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${notifications[item.key] ? 'bg-primary' : 'bg-slate-200 dark:bg-slate-800'}`}
                           >
                             <span className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${notifications[item.key] ? 'translate-x-5' : 'translate-x-0'}`} />
                           </button>
                        </div>
                      ))}
                   </div>
                </GlassCard>

                <GlassCard title="Delivery Channels" subtitle="Methodologies">
                   <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-4">
                      {[
                        { key: 'email', label: 'Email Address', icon: Mail },
                        { key: 'sms', label: 'SMS / Text', icon: Globe },
                        { key: 'push', label: 'Native Push', icon: Smartphone },
                      ].map((channel) => (
                        <div 
                          key={channel.key}
                          onClick={() => setNotifications({...notifications, [channel.key]: !notifications[channel.key]})}
                          className={`flex flex-col items-center justify-center p-6 rounded-3xl border-2 transition-all cursor-pointer ${
                            notifications[channel.key] 
                              ? 'bg-primary/5 border-primary shadow-lg shadow-primary/5' 
                              : 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800 grayscale opacity-50'
                          }`}
                        >
                           <channel.icon className={`w-8 h-8 mb-4 ${notifications[channel.key] ? 'text-primary' : 'text-slate-400'}`} />
                           <p className="text-[10px] font-black uppercase tracking-widest">{channel.label}</p>
                           <span className={`mt-2 inline-flex items-center px-1.5 py-0.5 rounded-full text-[8px] font-black uppercase tracking-widest ${notifications[channel.key] ? 'bg-primary text-white' : 'bg-slate-200 dark:bg-slate-800 text-slate-400'}`}>
                             {notifications[channel.key] ? 'Active' : 'Muted'}
                           </span>
                        </div>
                      ))}
                   </div>
                </GlassCard>
             </motion.div>
           )}

           {activeTab === 'System' && (
             <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                <GlassCard title="Telemetry Preferences" subtitle="Global Config">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-4">
                       <div className="space-y-2">
                          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 inline-flex items-center space-x-2">
                             <Activity className="w-3 h-3" /> <span>Sync Frequency</span>
                          </label>
                          <select className="w-full px-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl font-bold text-sm outline-none focus:ring-2 focus:ring-primary/20">
                             <option>High Speed (5 seconds)</option>
                             <option>Optimized (30 seconds)</option>
                             <option>Eco Mode (1 minute)</option>
                             <option>Battery Save (5 minutes)</option>
                          </select>
                       </div>
                       <div className="space-y-2">
                          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 inline-flex items-center space-x-2">
                             <Droplets className="w-3 h-3" /> <span>Unit of Measurement</span>
                          </label>
                          <select className="w-full px-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl font-bold text-sm outline-none focus:ring-2 focus:ring-primary/20">
                             <option>Gallons (US)</option>
                             <option>Liters (Metric)</option>
                             <option>Cubic Meters (m³)</option>
                          </select>
                       </div>
                    </div>
                </GlassCard>

                <GlassCard title="Hardware Fleet" subtitle="Infrastructure Settings">
                   <div className="space-y-4 py-4">
                      <div className="p-4 rounded-2xl bg-primary/5 border border-primary/10 flex items-center justify-between group cursor-pointer hover:bg-primary/10 transition-colors">
                         <div className="flex items-center space-x-4">
                            <div className="p-3 bg-primary text-white rounded-xl shadow-lg shadow-primary/20"><Cpu className="w-5 h-5 font-bold" /></div>
                            <div>
                               <p className="text-xs font-black text-slate-800 dark:text-white uppercase tracking-widest">Network Topology Map</p>
                               <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Auto-discovery active every 24h</p>
                            </div>
                         </div>
                         <ChevronRight className="w-5 h-5 text-primary group-hover:translate-x-1 transition-transform" />
                      </div>
                      <div className="p-4 rounded-2xl bg-emerald-500/5 border border-emerald-500/10 flex items-center justify-between group cursor-pointer hover:bg-emerald-500/10 transition-colors">
                         <div className="flex items-center space-x-4">
                            <div className="p-3 bg-emerald-500 text-white rounded-xl shadow-lg shadow-emerald-500/20"><FileCode className="w-5 h-5 font-bold" /></div>
                            <div>
                               <p className="text-xs font-black text-slate-800 dark:text-white uppercase tracking-widest">OTA Firmware Updates</p>
                               <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Automatic deployment enabled</p>
                            </div>
                         </div>
                         <ChevronRight className="w-5 h-5 text-emerald-500 group-hover:translate-x-1 transition-transform" />
                      </div>
                   </div>
                </GlassCard>
             </motion.div>
           )}
        </main>
      </div>

      <p className="text-center text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-widest mt-12 mb-8 font-sans">
        Profile changes are logged | Data encrypted via AES-256 | HydroWatch v4.2.1.
      </p>
    </motion.div>
  );
};

export default Settings;
