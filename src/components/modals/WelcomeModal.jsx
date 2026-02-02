import React from 'react';
import { TrendingUp, Play } from 'lucide-react';

const WelcomeModal = ({ onProceed, onSkip }) => (
  <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
    <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" onClick={onSkip} />
    <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full relative z-10 overflow-hidden animate-in fade-in zoom-in-95 duration-300">
      {/* Decorative Header Background */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-br from-blue-600 to-indigo-700 -z-10" />
      
      <div className="p-8 pt-10">
        <div className="w-16 h-16 bg-white rounded-2xl shadow-lg flex items-center justify-center mb-6">
          <TrendingUp className="w-8 h-8 text-blue-600" />
        </div>
        
        <h2 className="text-2xl font-bold text-slate-900 mb-2">AWS Pricing Calculator</h2>
        <p className="text-slate-500 text-sm mb-8">Estimate the cost of AWS products and services with our interactive dashboard.</p>

        <div className="space-y-4 mb-8">
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-xs font-bold flex-shrink-0 mt-0.5">1</div>
            <div>
              <h4 className="text-sm font-semibold text-slate-800">Add Services</h4>
              <p className="text-xs text-slate-500">Search the catalog and drag services to the canvas.</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-xs font-bold flex-shrink-0 mt-0.5">2</div>
            <div>
              <h4 className="text-sm font-semibold text-slate-800">Configure Service</h4>
              <p className="text-xs text-slate-500">Adjust sliders and settings to match your usage.</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-xs font-bold flex-shrink-0 mt-0.5">3</div>
            <div>
              <h4 className="text-sm font-semibold text-slate-800">View Estimate Totals</h4>
              <p className="text-xs text-slate-500">Analyze real-time costs and apply savings plans.</p>
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          <button 
            onClick={onSkip}
            className="flex-1 px-4 py-2.5 text-sm font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
          >
            Skip
          </button>
          <button 
            onClick={onProceed}
            className="flex-1 px-4 py-2.5 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition-colors flex items-center justify-center gap-2 shadow-lg shadow-blue-200"
          >
            <Play className="w-4 h-4 fill-current" />
            Proceed
          </button>
        </div>
      </div>
    </div>
  </div>
);

export default WelcomeModal;