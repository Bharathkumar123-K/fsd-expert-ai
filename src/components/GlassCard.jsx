import React from 'react';

const GlassCard = ({ children, className = '', title = '', subtitle = '', action = null }) => {
  return (
    <div className={`glass dark:bg-slate-900/40 p-6 rounded-2xl shadow-xl transition-all duration-300 border border-white/20 dark:border-slate-800/50 hover:shadow-2xl hover:-translate-y-1 ${className}`}>
      {(title || subtitle || action) && (
        <div className="flex items-center justify-between mb-6">
          <div>
            {title && (
              <h3 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
                {title}
              </h3>
            )}
            {subtitle && (
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 uppercase tracking-wider font-semibold">
                {subtitle}
              </p>
            )}
          </div>
          {action && <div>{action}</div>}
        </div>
      )}
      {children}
    </div>
  );
};

export default GlassCard;
