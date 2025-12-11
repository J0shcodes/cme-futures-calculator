"use client"

import { Calculator, RotateCcw, PlayCircle } from 'lucide-react';

import { DEFAULT_TRADE_STATE } from "@/constants";
import { useFormStore } from "@/store/useFormStore";
import { useContractStore } from "@/store/useContractStore";


const Header = () => {
    const {setFormState} = useFormStore()
  const currentSpec = useContractStore((state) => state.currentSpec())
    
    const handleReset = () => {
    setFormState(DEFAULT_TRADE_STATE);
  };

    const handleExample = () => {
    // Populate with a realistic example for the current contract
    const price = currentSpec.name.includes('Oil') ? 75.00 : 
                  currentSpec.name.includes('Gold') ? 2000.0 : 4500.00;
    
    setFormState({
      ...DEFAULT_TRADE_STATE,
      entryPrice: price.toFixed(currentSpec.decimals),
      exitPrice: (price + (currentSpec.tickSize * 10)).toFixed(currentSpec.decimals),
      stopLoss: (price - (currentSpec.tickSize * 20)).toFixed(currentSpec.decimals),
      targetPrice: (price + (currentSpec.tickSize * 40)).toFixed(currentSpec.decimals),
      quantity: '2',
      commission: '2.50',
      accountSize: '50000',
      maxRiskPercent: '1'
    });
  };

    return (
        <header className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
                <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                    <Calculator className="text-blue-600" />
                    CME Futures Calculator
                </h1>
                <p className="text-slate-500 mt-1">Professional PnL, Risk & Sizing Analysis</p>
            </div>

            <div className="flex gap-2">
                <button
                    onClick={handleExample}
                    className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-blue-700 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
                >
                    <PlayCircle size={16} /> Example
                </button>
                <button
                    onClick={handleReset}
                    className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
                >
                    <RotateCcw size={16} /> Clear
                </button>
            </div>
        </header>
    )
}

export default Header