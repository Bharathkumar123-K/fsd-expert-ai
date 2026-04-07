import React, { useContext, useState } from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import Chatbot from '../components/Chatbot';
import { Menu, X } from 'lucide-react';

export const ProtectedRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);

  if (loading) return (
    <div className="h-screen w-screen flex items-center justify-center bg-background">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
    </div>
  );
  
  if (!user) return <Navigate to="/login" replace />;

  return children;
};

const DashboardLayout = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    return (
        <div className="min-h-screen bg-background text-foreground flex overflow-hidden">
            {/* Sidebar Desktop */}
            <Sidebar />

            {/* Mobile Sidebar Overlay */}
            {isSidebarOpen && (
              <div 
                className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
                onClick={() => setIsSidebarOpen(false)}
              />
            )}

            {/* Mobile Sidebar Content */}
            <div className={`fixed inset-y-0 left-0 w-64 bg-background z-50 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out lg:hidden`}>
              <Sidebar />
              <button 
                onClick={() => setIsSidebarOpen(false)}
                className="absolute top-4 right-4 p-2 text-foreground"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col min-w-0 lg:ml-64">
                <div className="lg:hidden h-16 flex items-center px-4 bg-background border-b border-border">
                  <button onClick={() => setIsSidebarOpen(true)} className="p-2 -ml-2">
                    <Menu className="w-6 h-6" />
                  </button>
                  <h1 className="ml-4 text-xl font-bold text-primary">HydroWatch</h1>
                </div>
                
                <Navbar />
                
                <main className="flex-1 overflow-y-auto p-4 lg:p-8 custom-scrollbar relative">
                    <Outlet />
                    
                    <footer className="mt-12 py-8 border-t border-border/50 text-center text-slate-500 dark:text-slate-400 text-sm">
                      <p>&copy; 2026 HydroWatch SECE Monitoring System. All rights reserved.</p>
                      <p className="mt-1">Crafted for Water Sustainability & Intelligence.</p>
                    </footer>

                    {/* Project-wide AI Assistant */}
                    <Chatbot />
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;


