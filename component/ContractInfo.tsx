import React from 'react';
import { ContractSpec } from '../types';
import { Scale, Activity, DollarSign, Box } from 'lucide-react';

interface ContractInfoProps {
  spec: ContractSpec;
  contractCode: string;
}

export const ContractInfo: React.FC<ContractInfoProps> = ({ spec, contractCode }) => {
  return (
    <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-4 mb-6">
      <div className="flex items-center gap-2 mb-3 border-b border-slate-100 pb-2">
        <span className="bg-blue-600 text-white text-xs font-bold px-2 py-0.5 rounded">
          {contractCode}
        </span>
        <h2 className="text-lg font-semibold text-slate-800">{spec.name}</h2>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="flex flex-col">
          <span className="text-xs text-slate-500 uppercase tracking-wide flex items-center gap-1">
            <Activity size={12} /> Tick Size
          </span>
          <span className="font-mono text-slate-900 font-medium">{spec.tickSize}</span>
        </div>
        
        <div className="flex flex-col">
          <span className="text-xs text-slate-500 uppercase tracking-wide flex items-center gap-1">
            <DollarSign size={12} /> Tick Value
          </span>
          <span className="font-mono text-slate-900 font-medium">${spec.tickValue.toFixed(2)}</span>
        </div>
        
        <div className="flex flex-col">
          <span className="text-xs text-slate-500 uppercase tracking-wide flex items-center gap-1">
            <Scale size={12} /> Point Value
          </span>
          <span className="font-mono text-slate-900 font-medium">${spec.pointValue.toLocaleString()}</span>
        </div>
        
        <div className="flex flex-col">
          <span className="text-xs text-slate-500 uppercase tracking-wide flex items-center gap-1">
            <Box size={12} /> Unit
          </span>
          <span className="text-sm text-slate-900 truncate" title={spec.contractUnit}>
            {spec.contractUnit}
          </span>
        </div>
      </div>
    </div>
  );
};