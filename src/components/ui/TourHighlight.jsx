import React from 'react';
import { Search, MousePointerClick, BarChart3, ChevronRight } from 'lucide-react';

const TourHighlight = ({ step, onNext, onFinish }) => {
  // Config for each step
  const steps = {
    1: {
      position: "left-72 top-32", // Near Sidebar
      title: "Step 1: Add Services",
      desc: "Browse categories or use the search bar to find services. Drag them from here onto the center canvas.",
      icon: <Search className="w-5 h-5 text-white" />
    },
    2: {
      position: "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2", // Center Canvas
      title: "Step 2: Configure",
      desc: "Once added, services appear here. Use sliders to adjust instance sizes, storage, and quantity.",
      icon: <MousePointerClick className="w-5 h-5 text-white" />
    },
    3: {
      position: "right-80 top-32", // Near Right Panel
      title: "Step 3: Analyze Costs",
      desc: "See your itemized bill update instantly. Toggle 'Pricing Models' in the header to see potential savings.",
      icon: <BarChart3 className="w-5 h-5 text-white" />
    }
  };

  const current = steps[step];
  if (!current) return null;

  return (
    <div className="fixed inset-0 z-50 pointer-events-none">
      <div className="absolute inset-0 bg-slate-900/40" />
      
      {/* Tooltip Card */}
      <div className={`absolute ${current.position} pointer-events-auto`}>
        <div className="bg-white p-5 rounded-2xl shadow-[0_0_40px_rgba(0,0,0,0.2)] max-w-xs w-72 animate-in fade-in zoom-in-95 duration-300 relative">
          {/* Arrow Indicator (Simplified) */}
          <div className="absolute -left-2 top-6 w-4 h-4 bg-white rotate-45 transform" />

          <div className="flex items-center gap-3 mb-3">
             <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center shadow-md shadow-blue-200">
               {current.icon}
             </div>
             <h3 className="font-bold text-slate-800">{current.title}</h3>
          </div>
          
          <p className="text-sm text-slate-600 leading-relaxed mb-4">
            {current.desc}
          </p>

          <div className="flex justify-between items-center">
            <div className="flex gap-1">
              {[1, 2, 3].map(i => (
                <div key={i} className={`w-1.5 h-1.5 rounded-full ${i === step ? 'bg-blue-600' : 'bg-slate-200'}`} />
              ))}
            </div>
            <button 
              onClick={step === 3 ? onFinish : onNext}
              className="px-4 py-1.5 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors flex items-center gap-1"
            >
              {step === 3 ? "Finish Tour" : "Next"}
              {step !== 3 && <ChevronRight className="w-3 h-3" />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Spotlight Effect (Simulated via borders/glow on active areas) */}
      {step === 1 && (
        <div className="absolute left-0 top-[73px] bottom-0 w-72 border-2 border-blue-500 bg-blue-500/5 shadow-[0_0_0_9999px_rgba(15,23,42,0.4)] pointer-events-none" />
      )}
      {step === 2 && (
        <div className="absolute left-72 top-[137px] right-80 bottom-0 border-2 border-blue-500 bg-blue-500/5 shadow-[0_0_0_9999px_rgba(15,23,42,0.4)] pointer-events-none" />
      )}
      {step === 3 && (
        <div className="absolute right-0 top-[73px] bottom-0 w-80 border-2 border-blue-500 bg-blue-500/5 shadow-[0_0_0_9999px_rgba(15,23,42,0.4)] pointer-events-none" />
      )}
    </div>
  );
};

export default TourHighlight;