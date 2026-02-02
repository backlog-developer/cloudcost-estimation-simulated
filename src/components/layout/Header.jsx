import React from 'react';
import { TrendingUp, CreditCard, Package, CalendarClock, Percent } from 'lucide-react';

const STRATEGIES = [
  { id: 'pay_as_you_go', label: 'Pay-as-you-go', icon: <CreditCard className="w-4 h-4"/>, desc: 'Flexible, low risk' },
  { id: 'flat_rate', label: 'Flat rate', icon: <Package className="w-4 h-4"/>, desc: 'Predictable bundles' },
  { id: 'commit', label: 'Save when you commit', icon: <CalendarClock className="w-4 h-4"/>, desc: '1-3yr Term (Reserved)' },
  { id: 'volume', label: 'Pay less by using more', icon: <Percent className="w-4 h-4"/>, desc: 'Volume discounts' },
];

const Header = ({ stats, pricingStrategy, setPricingStrategy }) => {
  return (
    <header className="bg-white border-b border-slate-200 z-20 shadow-sm flex-shrink-0 relative">
      <div className="px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-2 rounded-lg text-white shadow-lg shadow-blue-200/50">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-800 tracking-tight">
              Cloud<span className="text-blue-600">Cost</span>
            </h1>
            <p className="text-[10px] font-medium text-slate-400 uppercase tracking-widest">Enterprise Estimator</p>
          </div>
        </div>

        <div className="text-right">
            <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Total / Month</div>
            <div className="text-2xl font-bold text-slate-900 tabular-nums tracking-tight">${stats.total.toFixed(2)}</div>
        </div>
      </div>

      {/* Pricing Strategy Selector */}
      <div className="px-6 pb-0 overflow-x-auto">
        <div className="flex space-x-1 border-b border-slate-100">
          {STRATEGIES.map(strategy => (
            <button
              key={strategy.id}
              onClick={() => setPricingStrategy(strategy.id)}
              className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-all min-w-max ${
                pricingStrategy === strategy.id 
                  ? 'border-blue-600 text-blue-700 bg-blue-50/50' 
                  : 'border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-50'
              }`}
            >
              {strategy.icon}
              <div className="text-left">
                <div className="leading-none">{strategy.label}</div>
                <div className="text-[10px] font-normal opacity-70 mt-0.5">{strategy.desc}</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Header;