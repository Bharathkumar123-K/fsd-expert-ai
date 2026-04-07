import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Droplets, Mail, ArrowLeft, Loader2, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    // Mock the password reset request
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-slate-50 dark:bg-slate-950 relative overflow-hidden font-sans">
      {/* Decorative Water Bubbles */}
      <div className="absolute top-[-10%] right-[-5%] w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-pulse-slow"></div>
      <div className="absolute bottom-[-10%] left-[-5%] w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse-slow"></div>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md px-4 z-10"
      >
        <div className="glass dark:bg-slate-900/60 p-8 rounded-3xl shadow-2xl border border-white/20 dark:border-slate-800">
          <div className="text-center mb-8">
            <div className="inline-flex p-4 bg-primary rounded-2xl shadow-lg shadow-primary/30 mb-6">
              <Droplets className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
              Reset Password
            </h1>
            <p className="text-slate-500 dark:text-slate-400 mt-2 font-medium">
              We'll help you get back to your dashboard.
            </p>
          </div>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 ml-1">Email Address</label>
                <div className="relative group">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-primary transition-colors" />
                  <input
                    type="email"
                    required
                    placeholder="john@example.com"
                    className="w-full pl-12 pr-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all dark:text-white"
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-primary hover:bg-primary-dark text-white rounded-2xl font-bold shadow-lg shadow-primary/25 transition-all flex items-center justify-center space-x-2 group active:scale-95 disabled:opacity-70"
              >
                {loading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <span>Send Recovery Email</span>
                )}
              </button>
            </form>
          ) : (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center space-y-6 py-4"
            >
              <div className="flex justify-center">
                <CheckCircle className="w-16 h-16 text-green-500" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Email Sent!</h3>
                <p className="text-slate-500 dark:text-slate-400">
                  Please check your inbox at <span className="font-bold text-primary">{email}</span> for instructions to reset your password.
                </p>
              </div>
            </motion.div>
          )}

          <div className="mt-8 text-center">
            <Link to="/login" className="inline-flex items-center space-x-2 text-primary font-bold hover:underline underline-offset-4 group">
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              <span>Back to Sign In</span>
            </Link>
          </div>
        </div>
        
        <p className="text-center mt-8 text-xs text-slate-400 dark:text-slate-500 font-medium uppercase tracking-widest">
          &copy; 2026 HYDRO-WATCH IOT SOLUTIONS
        </p>
      </motion.div>
    </div>
  );
};

export default ForgotPassword;
