import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Activity, 
  Cpu, 
  Bell, 
  FileText, 
  Settings, 
  Droplets 
} from 'lucide-react';

const Sidebar = () => {
  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
    { icon: Activity, label: 'Monitoring', path: '/monitoring' },
    { icon: Cpu, label: 'Devices', path: '/devices' },
    { icon: Bell, label: 'Alerts', path: '/alerts' },
    { icon: FileText, label: 'Reports', path: '/reports' },
    { icon: Settings, label: 'Settings', path: '/settings' },
  ];

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-white dark:bg-slate-900 border-r border-gray-200 dark:border-slate-800 transition-all duration-300 z-30 hidden lg:flex flex-col">
      <div className="p-6 flex items-center space-x-3 mb-4">
        <div className="p-2 bg-primary rounded-xl shadow-lg shadow-primary/20">
          <Droplets className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
          HydroWatch
        </h1>
      </div>

      <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                isActive
                  ? 'bg-primary/10 text-primary'
                  : 'text-slate-500 dark:text-slate-400 hover:bg-gray-50 dark:hover:bg-slate-800 hover:text-primary'
              }`
            }
          >
            <item.icon className="w-5 h-5 transition-transform duration-200 group-hover:scale-110" />
            <span className="font-medium">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 mt-auto mb-4 mx-4 rounded-2xl bg-gradient-to-br from-primary/5 to-accent/5 border border-primary/10 dark:from-primary/10 dark:to-accent/10">
        <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-2">Usage Tip</p>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Analyze monthly reports to optimize your water conservation!
        </p>
      </div>
    </aside>
  );
};

export default Sidebar;
