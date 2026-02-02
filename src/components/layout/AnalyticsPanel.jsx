import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { DollarSign, TrendingUp } from 'lucide-react'; 

const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899', '#6366F1', '#14B8A6', '#F97316'];

const AnalyticsPanel = ({ stats, pricingStrategy }) => {
  return (
    <aside className="w-80 bg-white border-l border-slate-200 flex flex-col z-10 relative">
      <div className="p-5 border-b border-slate-100 bg-slate-50/50">
          <h2 className="text-sm font-bold text-slate-800 flex items-center gap-2">
            <DollarSign className="w-4 h-4 text-green-600" />
            Cost Breakdown
          </h2>
      </div>

      <div className="flex-1 overflow-y-auto p-5 space-y-8">
        <div className="h-56 relative">
            {stats.total > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={stats.breakdown}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={75}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {stats.breakdown.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    formatter={(value) => `$${value.toFixed(2)}`}
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-slate-400 text-sm gap-2">
                <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center">
                  <DollarSign className="w-5 h-5 opacity-50" />
                </div>
                <p className="text-xs font-medium">No active costs</p>
              </div>
            )}
        </div>

        {stats.breakdown.length > 0 && (
          <div className="space-y-3">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Itemized Bill</h3>
              {stats.breakdown.sort((a,b) => b.value - a.value).map((item, idx) => (
                <div key={idx} className="flex items-center justify-between text-sm group">
                  <div className="flex items-center gap-2 overflow-hidden">
                    <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: COLORS[idx % COLORS.length] }}></div>
                    <span className="text-slate-600 truncate group-hover:text-blue-600 transition-colors">{item.name}</span>
                  </div>
                  <span className="font-semibold text-slate-900 tabular-nums">${item.value.toFixed(2)}</span>
                </div>
              ))}
          </div>
        )}
        
        {/* Contextual Tip based on Strategy */}
        {stats.total > 0 && (
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 mt-auto">
            <h4 className="text-slate-800 font-semibold text-xs mb-1 flex items-center gap-2">
              <TrendingUp className="w-3.5 h-3.5" />
              Strategy Insight
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              {pricingStrategy === 'pay_as_you_go' && "You are viewing On-Demand rates. No long-term contracts required."}
              {pricingStrategy === 'flat_rate' && "Simulating bundled pricing (e.g., Lightsail). Great for predictable small workloads."}
              {pricingStrategy === 'commit' && "Simulating a ~40% savings plan discount. Requires 1-3 year contract."}
              {pricingStrategy === 'volume' && "Applying tiered discounts. Add more resources (>5 units or >1TB) to see prices drop."}
            </p>
          </div>
        )}
      </div>
    </aside>
  );
};

export default AnalyticsPanel;