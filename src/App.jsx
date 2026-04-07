import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';

// Pages & Layouts
import Login from './pages/Login';
import Signup from './pages/Signup';
import ForgotPassword from './pages/ForgotPassword';
import DashboardLayout, { ProtectedRoute } from './layouts/DashboardLayout';
import DashboardOverview from './pages/DashboardOverview';

// Placeholder/Lazy Loaded Pages (to be implemented)
const Monitoring = lazy(() => import('./pages/Monitoring'));
const DeviceManagement = lazy(() => import('./pages/DeviceManagement'));
const AlertsPage = lazy(() => import('./pages/AlertsPage'));
const Reports = lazy(() => import('./pages/Reports'));
const Settings = lazy(() => import('./pages/Settings'));

const LoadingFallback = () => (
    <div className="h-full w-full flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
    </div>
);

function App() {
  return (
    <AuthProvider>
      <Router>
        <Toaster position="top-right" />
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />

           {/* Protected Routes */}
          <Route 
            path="/" 
            element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<DashboardOverview />} />
            <Route path="monitoring" element={
              <Suspense fallback={<LoadingFallback />}>
                <Monitoring />
              </Suspense>
            } />
            <Route path="devices" element={
              <Suspense fallback={<LoadingFallback />}>
                <DeviceManagement />
              </Suspense>
            } />
            <Route path="alerts" element={
              <Suspense fallback={<LoadingFallback />}>
                <AlertPageWrapper />
              </Suspense>
            } />
            <Route path="reports" element={
              <Suspense fallback={<LoadingFallback />}>
                <Reports />
              </Suspense>
            } />
            <Route path="settings" element={
              <Suspense fallback={<LoadingFallback />}>
                <Settings />
              </Suspense>
            } />
          </Route>
          
          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

// Wrapper for Alerts component (handling possible name mismatch in files)
const AlertPageWrapper = () => {
    return <AlertsPage />;
};

export default App;

