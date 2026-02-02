import React from 'react';
import { Trash2, Box } from 'lucide-react';
import { PRICING_DATA } from '../../constants/pricingData';

const ConfigPanel = ({ service, updateService, removeService, pricingStrategy }) => {
  // 1. Define the calculation logic inside the component
  const calculateBaseCost = () => {
    if (service.type === 'ec2') {
      const hourly = PRICING_DATA.ec2[service.config.instanceType].hourly;
      return hourly * 730 * service.config.count;
    } 
    else if (service.type === 's3') {
      const price = service.config.storageClass === 'standard' ? PRICING_DATA.units.s3_std.price : PRICING_DATA.units.s3_glacier.price;
      return price * service.config.storageGB;
    } 
    else if (service.type === 'rds') {
      const hourly = PRICING_DATA.rds[service.config.instanceType].hourly;
      return hourly * 730 * service.config.count;
    }
    else {
      const unitData = PRICING_DATA.units[service.type];
      return unitData ? unitData.price * service.config.units : 0;
    }
  };

  const getFinalCost = () => {
    const baseCost = calculateBaseCost();

    switch(pricingStrategy) {
      case 'flat_rate':
        if (service.type === 'ec2') {
           return PRICING_DATA.ec2[service.config.instanceType].flat * service.config.count;
        }
        if (service.type === 'rds') {
           return PRICING_DATA.rds[service.config.instanceType].flat * service.config.count;
        }
        return baseCost; 

      case 'commit':
        if (['ec2', 'rds', 'redshift', 'elasticache', 'opensearch'].includes(service.type)) {
          return baseCost * 0.6;
        }
        return baseCost;

      case 'volume':
        const isHighVolume = 
          (service.config.count >= 5) || 
          (service.config.storageGB >= 1000) || 
          (service.config.units >= 500);
        return isHighVolume ? baseCost * 0.85 : baseCost;

      default: return baseCost;
    }
  };

  // 2. Calculate the cost
  const cost = getFinalCost();

  // Helper labels for the UI badges
  const getBadge = () => {
    if (pricingStrategy === 'commit' && ['ec2', 'rds'].includes(service.type)) return { label: 'RESERVED -40%', color: 'bg-green-100 text-green-700 border-green-200' };
    if (pricingStrategy === 'flat_rate' && ['ec2', 'rds'].includes(service.type)) return { label: 'BUNDLE PRICE', color: 'bg-purple-100 text-purple-700 border-purple-200' };
    if (pricingStrategy === 'volume') {
      const isHigh = (service.config.count >= 5) || (service.config.storageGB >= 1000) || (service.config.units >= 500);
      if (isHigh) return { label: 'VOLUME TIER -15%', color: 'bg-orange-100 text-orange-700 border-orange-200' };
    }
    return null;
  };
  
  const badge = getBadge();

  // Helper to render specific config UI based on type
  const renderConfig = () => {
    if (service.type === 'ec2') {
      return (
        <>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">Instance Size</label>
            <select 
              className="w-full text-xs border-slate-200 rounded-md py-1.5"
              value={service.config.instanceType}
              onChange={(e) => updateService(service.id, { ...service.config, instanceType: e.target.value })}
            >
              {Object.keys(PRICING_DATA.ec2).map(t => (
                <option key={t} value={t}>{PRICING_DATA.ec2[t].label}</option>
              ))}
            </select>
          </div>
          <div className="mt-2">
            <div className="flex justify-between mb-1">
              <label className="block text-xs font-medium text-slate-500">Count</label>
              <span className="text-xs font-bold text-slate-700">{service.config.count}</span>
            </div>
            <input 
              type="range" min="1" max="50"
              className="w-full accent-blue-600 h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer"
              value={service.config.count}
              onChange={(e) => updateService(service.id, { ...service.config, count: parseInt(e.target.value) })}
            />
          </div>
        </>
      );
    }
    
    if (service.type === 's3') {
      return (
        <>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">Tier</label>
            <select 
              className="w-full text-xs border-slate-200 rounded-md py-1.5"
              value={service.config.storageClass}
              onChange={(e) => updateService(service.id, { ...service.config, storageClass: e.target.value })}
            >
              <option value="standard">Standard (Hot)</option>
              <option value="glacier">Glacier (Cold)</option>
            </select>
          </div>
          <div className="mt-2">
             <div className="flex justify-between mb-1">
                <label className="block text-xs font-medium text-slate-500">Amount (GB)</label>
                <span className="text-xs font-bold text-slate-700">{service.config.storageGB}</span>
              </div>
              <input 
                type="range" min="10" max="5000" step="10"
                className="w-full accent-green-600 h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer"
                value={service.config.storageGB}
                onChange={(e) => updateService(service.id, { ...service.config, storageGB: parseInt(e.target.value) })}
              />
          </div>
        </>
      );
    }

    if (service.type === 'rds') {
      return (
        <>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">DB Type</label>
            <select 
              className="w-full text-xs border-slate-200 rounded-md py-1.5"
              value={service.config.instanceType}
              onChange={(e) => updateService(service.id, { ...service.config, instanceType: e.target.value })}
            >
              {Object.keys(PRICING_DATA.rds).map(t => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
          <div className="mt-2">
            <div className="flex justify-between mb-1">
              <label className="block text-xs font-medium text-slate-500">Nodes</label>
              <span className="text-xs font-bold text-slate-700">{service.config.count}</span>
            </div>
            <input 
              type="range" min="1" max="10"
              className="w-full accent-blue-600 h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer"
              value={service.config.count}
              onChange={(e) => updateService(service.id, { ...service.config, count: parseInt(e.target.value) })}
            />
          </div>
        </>
      );
    }

    const unitData = PRICING_DATA.units[service.type];
    if (unitData) {
      return (
        <div>
           <div className="flex justify-between mb-1">
              <label className="block text-xs font-medium text-slate-500">{unitData.label}</label>
              <span className="text-xs font-bold text-slate-700">{service.config.units} {unitData.unit.split(' ')[0]}</span>
            </div>
            <input 
              type="range" min="1" max="1000" step="1"
              className="w-full accent-indigo-600 h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer"
              value={service.config.units}
              onChange={(e) => updateService(service.id, { ...service.config, units: parseInt(e.target.value) })}
            />
            <p className="text-[10px] text-slate-400 mt-1">
              @ ${unitData.price}/{unitData.unit}
            </p>
        </div>
      );
    }

    return <div className="text-xs text-red-400">Config Error</div>;
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow relative group animate-in fade-in zoom-in-95 duration-200">
      <button 
        onClick={() => removeService(service.id)}
        className="absolute top-3 right-3 text-slate-300 hover:text-red-500 transition-colors p-1"
      >
        <Trash2 className="w-3.5 h-3.5" />
      </button>

      <div className="flex items-center gap-3 mb-3 pr-6">
        <div className="p-2 bg-slate-100 rounded-lg text-slate-600">
          <Box className="w-4 h-4" />
        </div>
        <div className="overflow-hidden">
          <h3 className="font-semibold text-sm text-slate-800 truncate">{service.name}</h3>
          {badge && (
            <span className={`text-[9px] px-1.5 py-0.5 rounded-full border font-medium ${badge.color}`}>
              {badge.label}
            </span>
          )}
        </div>
      </div>

      <div className="space-y-3">
        {renderConfig()}
      </div>

      <div className="mt-3 pt-3 border-t border-slate-100 flex justify-between items-center">
        <span className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Est. Cost</span>
        <span className="text-base font-bold text-slate-900">${cost.toFixed(2)}</span>
      </div>
    </div>
  );
};

export default ConfigPanel;