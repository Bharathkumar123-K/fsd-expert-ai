import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  MoreVertical, 
  Cpu, 
  CheckCircle, 
  XCircle, 
  Wifi, 
  WifiOff, 
  Settings2,
  Trash2,
  Edit,
  MapPin,
  X,
  AlertTriangle,
  Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-hot-toast';
import GlassCard from '../components/GlassCard';

const DeviceManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isClearConfirmOpen, setIsClearConfirmOpen] = useState(false);
  
  const [devices, setDevices] = useState([
    { id: 'SEN-001-A', name: 'Main Inlet Sensor', location: 'Ground Floor Tank', status: 'Online', signal: 92, lastSeen: '2 mins ago', type: 'Flow' },
    { id: 'SEN-042-B', name: 'North Wing PH-S', location: 'Section B3 Roof', status: 'Online', signal: 78, lastSeen: '5 mins ago', type: 'Quality' },
    { id: 'SEN-105-C', name: 'South Wing Leak Det', location: 'Basement 1 Pipeline', status: 'Offline', signal: 0, lastSeen: '2 hours ago', type: 'Leak' },
    { id: 'SEN-209-D', name: 'Kitchen Main Supply', location: 'Block A Kitchen', status: 'Online', signal: 85, lastSeen: '10 mins ago', type: 'Flow' },
    { id: 'SEN-312-E', name: 'Gardening Irrigation', location: 'South Lawn Pump Room', status: 'Maintenance', signal: 45, lastSeen: '1 hour ago', type: 'Flow' },
  ]);

  const [newDevice, setNewDevice] = useState({
    name: '',
    id: '',
    location: '',
    type: 'Flow',
    status: 'Online'
  });

  const filteredDevices = devices.filter(d => 
    d.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    d.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddDevice = (e) => {
    e.preventDefault();
    if (!newDevice.name || !newDevice.id || !newDevice.location) {
      toast.error('Please fill all required fields');
      return;
    }

    if (devices.some(d => d.id === newDevice.id)) {
      toast.error('Device ID already exists');
      return;
    }

    const deviceToAdd = {
      ...newDevice,
      signal: newDevice.status === 'Online' ? 100 : 0,
      lastSeen: 'Just now'
    };

    setDevices([deviceToAdd, ...devices]);
    setNewDevice({ name: '', id: '', location: '', type: 'Flow', status: 'Online' });
    setIsAddModalOpen(false);
    toast.success('Device added successfully');
  };

  const handleDeleteDevice = (id) => {
    setDevices(devices.filter(d => d.id !== id));
    toast.success('Device removed successfully');
  };

  const handleClearAll = () => {
    setDevices([]);
    setIsClearConfirmOpen(false);
    toast.success('All devices removed');
  };

  const sensorTypes = ['Flow', 'Quality', 'Leak', 'Temperature', 'Level'];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8 relative"
    >
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
            <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
              Sensor <span className="text-primary">Management</span>
            </h1>
            <p className="text-slate-500 dark:text-slate-400 font-medium font-sans">
              Provision, configure, and monitor your IoT hardware fleet.
            </p>
        </div>
        <div className="flex items-center space-x-3">
            <button 
                onClick={() => setIsClearConfirmOpen(true)}
                disabled={devices.length === 0}
                className="flex items-center space-x-2 px-6 py-3 bg-rose-500/10 text-rose-500 rounded-2xl font-bold text-sm border border-rose-500/20 hover:bg-rose-500 hover:text-white transition-all active:scale-95 disabled:opacity-50 disabled:grayscale"
            >
                <Trash2 className="w-5 h-5" />
                <span className="hidden sm:inline">Clear Data</span>
            </button>
            <button 
                onClick={() => setIsAddModalOpen(true)}
                className="flex items-center space-x-2 px-6 py-3 bg-primary text-white rounded-2xl font-bold text-sm shadow-lg shadow-primary/20 hover:scale-105 transition-transform active:scale-95 group"
            >
                <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform" />
                <span>Add New Sensor</span>
            </button>
        </div>
      </header>

      {/* Control Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-96 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-primary transition-colors" />
          <input 
            type="text" 
            placeholder="Search by ID or Name..."
            className="w-full pl-12 pr-4 py-3 bg-white dark:bg-slate-900/50 border border-border rounded-xl outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm font-medium"
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center space-x-3 w-full sm:w-auto">
          <button className="flex-1 sm:flex-none flex items-center justify-center space-x-2 px-4 py-3 bg-white dark:bg-slate-900 border border-border rounded-xl text-sm font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-50 transition-colors">
            <Filter className="w-4 h-4 text-slate-400" />
            <span>Filter Status</span>
          </button>
          <button className="p-3 bg-white dark:bg-slate-900 border border-border rounded-xl hover:bg-slate-50 transition-colors">
            <Settings2 className="w-5 h-5 text-slate-400" />
          </button>
        </div>
      </div>

      {/* Devices List */}
      <GlassCard className="!p-0 overflow-hidden min-h-[400px]">
        <div className="overflow-x-auto h-full">
          <table className="w-full text-left">
            <thead className="bg-slate-50/50 dark:bg-slate-800/30 border-b border-border">
              <tr>
                <th className="py-5 px-6 text-xs font-black text-slate-400 uppercase tracking-widest">Hardware Information</th>
                <th className="py-5 px-6 text-xs font-black text-slate-400 uppercase tracking-widest">Telemetry Type</th>
                <th className="py-5 px-6 text-xs font-black text-slate-400 uppercase tracking-widest">Deployment Location</th>
                <th className="py-5 px-6 text-xs font-black text-slate-400 uppercase tracking-widest">Network Status</th>
                <th className="py-5 px-6 text-xs font-black text-slate-400 uppercase tracking-widest text-right">Administrative Actions</th>
              </tr>
            </thead>
            <motion.tbody layout>
              <AnimatePresence mode="popLayout">
                {filteredDevices.map((device) => (
                    <motion.tr 
                        key={device.id} 
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        layout
                        className="border-b border-border/50 hover:bg-primary/[0.02] dark:hover:bg-primary/[0.05] transition-colors group"
                    >
                        <td className="py-6 px-6">
                            <div className="flex items-center space-x-4">
                            <div className={`p-3 rounded-2xl ${device.status === 'Online' ? 'bg-emerald-500/10 text-emerald-500' : device.status === 'Offline' ? 'bg-rose-500/10 text-rose-500' : 'bg-amber-500/10 text-amber-500'} ring-4 ring-white dark:ring-slate-900 group-hover:scale-110 transition-transform`}>
                                <Cpu className="w-6 h-6" />
                            </div>
                            <div>
                                <p className="text-sm font-black text-slate-800 dark:text-white tracking-tight">{device.name}</p>
                                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wider leading-none mt-1">{device.id}</p>
                            </div>
                            </div>
                        </td>
                        <td className="py-6 px-6 whitespace-nowrap">
                            <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-lg text-[10px] font-black uppercase tracking-widest">
                            {device.type} SENSOR
                            </span>
                        </td>
                        <td className="py-6 px-6">
                            <div className="flex items-center space-x-2 text-slate-500 dark:text-slate-400">
                            <MapPin className="w-3.5 h-3.5" />
                            <p className="text-sm font-medium">{device.location}</p>
                            </div>
                        </td>
                        <td className="py-6 px-6">
                            <div className="flex items-center space-x-4">
                            <div className="flex-1 w-20 bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden hidden sm:block">
                                <div 
                                className={`h-full ${device.status === 'Online' ? 'bg-emerald-500' : 'bg-slate-400'} transition-all duration-1000`}
                                style={{ width: `${device.signal}%` }}
                                />
                            </div>
                            <div className="flex items-center space-x-2">
                                {device.status === 'Online' ? <Wifi className="w-4 h-4 text-emerald-500" /> : <WifiOff className="w-4 h-4 text-rose-400" />}
                                <span className={`text-xs font-bold ${device.status === 'Online' ? 'text-emerald-500' : 'text-rose-400'}`}>
                                {device.status}
                                </span>
                            </div>
                            </div>
                        </td>
                        <td className="py-6 px-6">
                            <div className="flex items-center justify-end space-x-2">
                            <button className="p-2 text-slate-400 hover:text-primary hover:bg-primary/10 rounded-xl transition-all" title="Edit Hardware">
                                <Edit className="w-4 h-4" />
                            </button>
                            <button 
                                onClick={() => handleDeleteDevice(device.id)}
                                className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 rounded-xl transition-all" 
                                title="Decommission"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                            <button className="p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all">
                                <MoreVertical className="w-4 h-4" />
                            </button>
                            </div>
                        </td>
                    </motion.tr>
                ))}
              </AnimatePresence>
            </motion.tbody>
          </table>
          {filteredDevices.length === 0 && (
            <motion.div 
               initial={{ opacity: 0, scale: 0.9 }}
               animate={{ opacity: 1, scale: 1 }}
               className="flex flex-col items-center justify-center py-20 text-center"
            >
              <Cpu className="w-16 h-16 text-slate-200 dark:text-slate-800 mb-4 animate-bounce" />
              <p className="text-lg font-black text-slate-800 dark:text-white uppercase tracking-tighter">No Hardware Discovered</p>
              <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xs mx-auto mt-2 font-medium">
                {searchTerm ? `We couldn't find any sensors matching "${searchTerm}".` : "Your sensor fleet is empty. Start by adding a new device."}
              </p>
              <button 
                onClick={() => { setSearchTerm(''); setIsAddModalOpen(true); }}
                className="mt-6 text-primary font-bold text-sm hover:underline underline-offset-4 flex items-center space-x-2"
              >
                <span>{searchTerm ? "Clear current search" : "Provision a new sensor"}</span>
              </button>
            </motion.div>
          )}
        </div>
        <div className="p-6 bg-slate-50/50 dark:bg-slate-800/30 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
           <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
             Live Management View | Count: <span className="text-primary font-black">{devices.length}</span>
           </p>
           <div className="flex items-center space-x-2">
             <button className="px-4 py-2 bg-white dark:bg-slate-900 border border-border rounded-xl text-xs font-bold hover:bg-slate-50 transition-colors shadow-sm disabled:opacity-50">Previous</button>
             <button className="px-4 py-2 bg-primary text-white rounded-xl text-xs font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-transform">Next</button>
           </div>
        </div>
      </GlassCard>

      {/* Add Device Modal */}
      <AnimatePresence>
        {isAddModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAddModalOpen(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg glass dark:bg-slate-900 rounded-[2.5rem] shadow-2xl border border-white/20 overflow-hidden"
            >
              <div className="p-8">
                <div className="flex items-center justify-between mb-8">
                   <div className="flex items-center space-x-3">
                      <div className="p-3 bg-primary/10 rounded-2xl">
                         <Plus className="w-6 h-6 text-primary" />
                      </div>
                      <h3 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tighter">Add New Sensor</h3>
                   </div>
                   <button onClick={() => setIsAddModalOpen(false)} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors">
                     <X className="w-6 h-6 text-slate-400" />
                   </button>
                </div>

                <form onSubmit={handleAddDevice} className="space-y-6">
                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                         <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Sensor Name*</label>
                         <input 
                            required
                            placeholder="e.g. Tank Beta Floor 2"
                            className="w-full px-4 py-3 bg-white/50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all font-medium text-sm"
                            value={newDevice.name}
                            onChange={(e) => setNewDevice({...newDevice, name: e.target.value})}
                         />
                      </div>
                      <div className="space-y-2">
                         <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Hardware ID*</label>
                         <input 
                            required
                            placeholder="MTR-XXXX-X"
                            className="w-full px-4 py-3 bg-white/50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all font-medium text-sm"
                            value={newDevice.id}
                            onChange={(e) => setNewDevice({...newDevice, id: e.target.value})}
                         />
                      </div>
                   </div>

                   <div className="space-y-2">
                      <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Deployment Location*</label>
                      <div className="relative">
                        <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input 
                            required
                            placeholder="Enter specific zone or building area"
                            className="w-full pl-12 pr-4 py-3 bg-white/50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all font-medium text-sm"
                            value={newDevice.location}
                            onChange={(e) => setNewDevice({...newDevice, location: e.target.value})}
                        />
                      </div>
                   </div>

                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                         <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Telemetry Type</label>
                         <select 
                            className="w-full px-4 py-3 bg-white/50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all font-bold text-sm h-[46px]"
                            value={newDevice.type}
                            onChange={(e) => setNewDevice({...newDevice, type: e.target.value})}
                         >
                            {sensorTypes.map(t => <option key={t} value={t}>{t} Sensor</option>)}
                         </select>
                      </div>
                      <div className="space-y-2">
                         <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Initial Status</label>
                         <div className="flex items-center space-x-2 h-[46px]">
                            <button 
                                type="button"
                                onClick={() => setNewDevice({...newDevice, status: 'Online'})}
                                className={`flex-1 py-3 rounded-xl text-xs font-bold uppercase tracking-widest border transition-all ${newDevice.status === 'Online' ? 'bg-emerald-500 text-white border-emerald-500 shadow-lg shadow-emerald-500/20' : 'bg-white dark:bg-slate-800 border-border text-slate-500'}`}
                            >
                                Online
                            </button>
                            <button 
                                type="button"
                                onClick={() => setNewDevice({...newDevice, status: 'Offline'})}
                                className={`flex-1 py-3 rounded-xl text-xs font-bold uppercase tracking-widest border transition-all ${newDevice.status === 'Offline' ? 'bg-rose-500 text-white border-rose-500 shadow-lg shadow-rose-500/20' : 'bg-white dark:bg-slate-800 border-border text-slate-500'}`}
                            >
                                Offline
                            </button>
                         </div>
                      </div>
                   </div>

                   <div className="pt-4 flex items-center space-x-4">
                      <button 
                        type="button"
                        onClick={() => setIsAddModalOpen(false)}
                        className="flex-1 py-4 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-slate-200 transition-colors"
                      >
                         Cancel
                      </button>
                      <button 
                        type="submit"
                        className="flex-1 py-4 bg-primary text-white rounded-2xl font-black uppercase tracking-widest text-xs shadow-xl shadow-primary/25 hover:scale-[1.02] active:scale-95 transition-all"
                      >
                         Register Device
                      </button>
                   </div>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Clear Confirmation Modal */}
      <AnimatePresence>
        {isClearConfirmOpen && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               className="absolute inset-0 bg-rose-950/40 backdrop-blur-sm"
               onClick={() => setIsClearConfirmOpen(false)}
            />
            <motion.div 
               initial={{ opacity: 0, scale: 0.9, y: 20 }}
               animate={{ opacity: 1, scale: 1, y: 0 }}
               exit={{ opacity: 0, scale: 0.9, y: 20 }}
               className="relative w-full max-w-sm bg-white dark:bg-slate-900 rounded-[2rem] shadow-2xl p-8 text-center border-2 border-rose-500/20"
            >
                <div className="w-16 h-16 bg-rose-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                   <AlertTriangle className="w-8 h-8 text-rose-500" />
                </div>
                <h3 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tighter mb-2">Wipe All Hardware Data?</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mb-8">
                   This action is destructive and irreversible. All registered IoT nodes will be purged from the dashboard.
                </p>
                <div className="flex flex-col space-y-3">
                   <button 
                     onClick={handleClearAll}
                     className="w-full py-4 bg-rose-500 text-white rounded-2xl font-black uppercase tracking-widest text-xs shadow-xl shadow-rose-500/25 hover:bg-rose-600 transition-colors"
                   >
                      Yes, Wipe All Sensors
                   </button>
                   <button 
                     onClick={() => setIsClearConfirmOpen(false)}
                     className="w-full py-4 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-slate-200 transition-colors"
                   >
                      Abort Action
                   </button>
                </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default DeviceManagement;

