import { useMemo } from 'react';
import { PRICING_DATA } from '../constants/pricingData';

export const useCloudCosts = (services, pricingStrategy) => {
  return useMemo(() => {
    let total = 0;
    const breakdown = [];

    services.forEach(s => {
      let baseCost = 0;
      // 1. Calculate Base Cost
      if (s.type === 'ec2') {
        baseCost = PRICING_DATA.ec2[s.config.instanceType].hourly * 730 * s.config.count;
      } else if (s.type === 's3') {
        const price = s.config.storageClass === 'standard' ? PRICING_DATA.units.s3_std.price : PRICING_DATA.units.s3_glacier.price;
        baseCost = price * s.config.storageGB;
      } else if (s.type === 'rds') {
        baseCost = PRICING_DATA.rds[s.config.instanceType].hourly * 730 * s.config.count;
      } else {
        const unitData = PRICING_DATA.units[s.type];
        if (unitData) baseCost = unitData.price * s.config.units;
      }

      let finalCost = baseCost;

      // 2. Apply Strategy
      if (pricingStrategy === 'flat_rate') {
        if (s.type === 'ec2') finalCost = PRICING_DATA.ec2[s.config.instanceType].flat * s.config.count;
        else if (s.type === 'rds') finalCost = PRICING_DATA.rds[s.config.instanceType].flat * s.config.count;
      } 
      else if (pricingStrategy === 'commit') {
        if (['ec2', 'rds', 'redshift', 'elasticache'].includes(s.type)) finalCost = baseCost * 0.6;
      }
      else if (pricingStrategy === 'volume') {
         const isHigh = (s.config.count >= 5) || (s.config.storageGB >= 1000) || (s.config.units >= 500);
         if (isHigh) finalCost = baseCost * 0.85;
      }

      total += finalCost;
      
      // 3. Add to Breakdown
      const existing = breakdown.find(b => b.name === s.name);
      if (existing) {
        existing.value += finalCost;
      } else {
        breakdown.push({ name: s.name, value: finalCost });
      }
    });

    return { total, breakdown };
  }, [services, pricingStrategy]);
};