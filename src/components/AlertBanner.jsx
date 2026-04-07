import React from 'react';
import { AlertCircle, ArrowRight } from 'lucide-react';

const AlertBanner = ({ alerts }) => {
  if (!alerts || alerts.length === 0) return null;

  return (
    <div className="space-y-4 mb-8">
      {alerts.map((alert, index) => (
        <div 
          key={index} 
          className="bg-red-50 border-l-4 border-red-500 p-4 shadow-sm flex items-center justify-between"
          role="alert"
        >
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <AlertCircle className="h-5 w-5 text-red-500" />
            </div>
            <div className="ml-3">
              <p className="text-sm text-red-700 font-bold uppercase tracking-tight">
                {alert.type} DETECTED
              </p>
              <p className="text-xs text-red-600">
                Meter ID: {alert.meterId} | Usage: {alert.gallonsUsed} Gal
              </p>
            </div>
          </div>
          <button className="flex items-center text-red-700 hover:text-red-900 text-xs font-semibold uppercase">
            Investigate <ArrowRight className="ml-1 w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
};

export default AlertBanner;
