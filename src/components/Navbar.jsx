import React, { useContext } from 'react';
import { Search, Bell, User, LogOut } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import ThemeToggle from './ThemeToggle';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <header className="h-16 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-gray-200 dark:border-slate-800 sticky top-0 z-20 flex items-center justify-between px-4 lg:px-8">
      {/* Title / Breadcrumb (placeholder) */}
      <div className="flex items-center space-x-4">
        <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-100 hidden sm:block">
          Overview
        </h2>
      </div>

      {/* Action Bar */}
      <div className="flex items-center space-x-2 sm:space-x-4">
        <div className="relative group hidden md:block">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" />
          <input
            type="text"
            placeholder="Search sensors..."
            className="pl-10 pr-4 py-2 bg-gray-100 dark:bg-slate-800 border-none rounded-xl text-sm focus:ring-2 focus:ring-primary w-64 transition-all duration-200"
          />
        </div>

        <ThemeToggle />

        <button className="p-2 rounded-lg bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors relative">
          <Bell className="w-5 h-5 text-slate-600 dark:text-slate-400" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 border-2 border-white dark:border-slate-900 rounded-full"></span>
        </button>

        <div className="h-6 w-px bg-gray-200 dark:border-slate-800 mx-1 sm:mx-2 hidden sm:block" />

        <div className="flex items-center space-x-3 group cursor-pointer">
          <div className="flex flex-col text-right hidden sm:flex">
            <span className="text-sm font-semibold text-slate-800 dark:text-slate-100 uppercase tracking-tight">
              {user?.name || 'Facility Admin'}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400">Master Control</span>
          </div>
          <div className="p-2 bg-primary/10 rounded-xl group-hover:bg-primary/20 transition-colors duration-200 ring-2 ring-primary/20">
            <User className="w-5 h-5 text-primary" />
          </div>
          <button
            onClick={logout}
            className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-slate-400 hover:text-red-500 transition-colors"
            title="Logout"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
