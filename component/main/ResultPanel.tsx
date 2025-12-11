"use client";

import { useMemo } from "react";

import { ContractSpec } from "@/types";
import {
  TrendingUp,
  TrendingDown,
  ShieldAlert,
  Target,
} from "lucide-react";
import { calculateResults } from "@/services/calculator";
import { useFormStore } from "@/store/useFormStore";
import { useContractStore } from "@/store/useContractStore";

interface ResultsPanelProps {
  spec: ContractSpec;
  hasErrors: boolean;
}

export const ResultsPanel: React.FC<ResultsPanelProps> = ({
  spec,
  hasErrors,
}) => {
  const { formState } = useFormStore();
  const currentSpec = useContractStore((state) => state.currentSpec());

  const results = useMemo(
    () => calculateResults(formState, currentSpec),
    [formState, currentSpec]
  );
  const isProfit = results.pnlUSD >= 0;
  const pnlColor = isProfit ? "text-emerald-600" : "text-red-600";
  const pnlBg = isProfit ? "bg-emerald-50" : "bg-red-50";
  const pnlBorder = isProfit ? "border-emerald-200" : "border-red-200";

  // Format currency
  const fmtMoney = (val: number) =>
    val.toLocaleString("en-US", { style: "currency", currency: "USD" });

  // Format decimals based on contract spec
  const fmtPrice = (val: number) => val.toFixed(spec.decimals);

  if (hasErrors) {
    return (
      <div className="h-full flex items-center justify-center p-8 bg-slate-50 border border-slate-200 rounded-xl border-dashed">
        <div className="text-center text-slate-400">
          <ShieldAlert className="mx-auto mb-2 opacity-50" size={32} />
          <p>Fix input errors to see results</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Main PnL Card */}
      <div
        className={`rounded-xl border ${pnlBorder} ${pnlBg} p-6 shadow-sm relative overflow-hidden transition-colors duration-300`}
      >
        <div className="absolute top-0 right-0 p-4 opacity-10">
          {isProfit ? <TrendingUp size={100} /> : <TrendingDown size={100} />}
        </div>

        <h3 className="text-sm uppercase tracking-wider font-semibold text-slate-500 mb-1">
          Estimated PnL
        </h3>
        <div className={`text-4xl font-bold tracking-tight mb-4 ${pnlColor}`}>
          {results.pnlUSD < 0 ? "-" : "+"}
          {fmtMoney(Math.abs(results.pnlUSD))}
        </div>

        <div className="grid grid-cols-3 gap-4 border-t border-slate-200/50 pt-4">
          <div>
            <span className="block text-xs text-slate-500 uppercase">
              Ticks
            </span>
            <span className={`font-mono font-medium ${pnlColor}`}>
              {results.pnlTicks.toFixed(0)}
            </span>
          </div>
          <div>
            <span className="block text-xs text-slate-500 uppercase">
              Points
            </span>
            <span className={`font-mono font-medium ${pnlColor}`}>
              {results.pnlPoints.toFixed(2)}
            </span>
          </div>
          <div>
            <span className="block text-xs text-slate-500 uppercase">
              Break-Even
            </span>
            <span className="font-mono font-medium text-slate-700">
              {results.breakEven > 0 ? fmtPrice(results.breakEven) : "-"}
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Risk Analysis */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="p-1.5 bg-orange-100 text-orange-600 rounded">
              <ShieldAlert size={16} />
            </div>
            <h3 className="font-semibold text-slate-800">Risk Analysis</h3>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between items-baseline">
              <span className="text-sm text-slate-600">Risk / Reward</span>
              <span className="font-mono font-medium text-slate-900">
                {results.riskRewardRatio
                  ? `1 : ${results.riskRewardRatio.toFixed(2)}`
                  : "--"}
              </span>
            </div>
            <div className="flex justify-between items-baseline">
              <span className="text-sm text-slate-600">Risk Amount</span>
              <span className="font-mono font-medium text-red-600">
                {fmtMoney(results.dollarRisk)}
              </span>
            </div>
            <div className="flex justify-between items-baseline">
              <span className="text-sm text-slate-600">Reward Amount</span>
              <span className="font-mono font-medium text-emerald-600">
                {fmtMoney(results.dollarReward)}
              </span>
            </div>
          </div>
        </div>

        {/* Position Sizing */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="p-1.5 bg-blue-100 text-blue-600 rounded">
              <Target size={16} />
            </div>
            <h3 className="font-semibold text-slate-800">Sizing Guide</h3>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between items-baseline">
              <span className="text-sm text-slate-600">Max Contracts</span>
              <span className="font-mono font-bold text-blue-600 text-lg">
                {results.maxContracts}
              </span>
            </div>
            <div className="flex justify-between items-baseline">
              <span className="text-sm text-slate-600">Total Risk</span>
              <span className="font-mono font-medium text-slate-900">
                {fmtMoney(results.positionTotalRisk)}
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-2 italic">
              Based on max risk % and stop loss distance.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
