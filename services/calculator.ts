// import { ContractSpec, TradeState, CalculationResults, ValidationErrors } from '../types';
import { TradeState, ContractSpec, ValidationErrors, CalculationResults } from "@/types";

// Helper to check if a value adheres to the tick size
export const validateTickSize = (value: number, tickSize: number): boolean => {
  if (isNaN(value)) return false;
  // Use a small epsilon for floating point comparison
  const remainder = (value / tickSize) % 1;
  // Allow if remainder is very close to 0 or very close to 1
  return remainder < 0.001 || remainder > 0.999;
};

export const validateInputs = (state: TradeState, spec: ContractSpec): ValidationErrors => {
  const errors: ValidationErrors = {};
  
  const checkField = (field: keyof ValidationErrors, name: string) => {
    const valueStr = state[field];
    const val = parseFloat(valueStr || '');
    
    if (valueStr && !isNaN(val)) {
      if (!validateTickSize(val, spec.tickSize)) {
        errors[field] = `${name} must be a multiple of ${spec.tickSize}`;
      }
    }
  };

  checkField('entryPrice', 'Entry');
  checkField('exitPrice', 'Exit');
  checkField('stopLoss', 'Stop Loss');
  checkField('targetPrice', 'Target');

  return errors;
};

export const calculateResults = (state: TradeState, spec: ContractSpec): CalculationResults => {
  const entry = parseFloat(state.entryPrice);
  const exit = parseFloat(state.exitPrice);
  const qty = parseInt(state.quantity) || 0;
  const comm = parseFloat(state.commission) || 0;
  const stop = parseFloat(state.stopLoss);
  const target = parseFloat(state.targetPrice);
  const account = parseFloat(state.accountSize) || 0;
  const riskPct = parseFloat(state.maxRiskPercent) || 0;

  const isLong = state.direction === 'Long';
  const hasEntryExit = !isNaN(entry) && !isNaN(exit) && qty > 0;

  let pnlUSD = 0;
  let pnlTicks = 0;
  let pnlPoints = 0;
  let breakEven = 0;

  // PnL Calculation
  if (hasEntryExit) {
    const rawDiff = isLong ? (exit - entry) : (entry - exit);
    pnlPoints = rawDiff;
    pnlTicks = rawDiff / spec.tickSize;
    pnlUSD = (rawDiff * spec.pointValue * qty) - (comm * qty);
  }

  // Break-even
  if (!isNaN(entry)) {
    const commOffset = comm / spec.pointValue;
    breakEven = isLong ? (entry + commOffset) : (entry - commOffset);
  }

  // Risk Metrics
  let dollarRisk = 0;
  let dollarReward = 0;
  let riskRewardRatio = null;

  if (!isNaN(entry) && !isNaN(stop) && qty > 0) {
    // Risk is absolute difference between entry and stop
    const riskDiff = Math.abs(entry - stop);
    dollarRisk = riskDiff * spec.pointValue * qty;
  }

  if (!isNaN(entry) && !isNaN(target) && qty > 0) {
    const rewardDiff = Math.abs(target - entry);
    dollarReward = rewardDiff * spec.pointValue * qty;
  }

  if (dollarRisk > 0 && dollarReward > 0) {
    riskRewardRatio = dollarReward / dollarRisk;
  }

  // Position Sizing
  let maxContracts = 0;
  let positionTotalRisk = 0;

  if (account > 0 && riskPct > 0 && !isNaN(entry) && !isNaN(stop)) {
    const riskAmount = account * (riskPct / 100);
    const riskPerContract = Math.abs(entry - stop) * spec.pointValue;
    
    if (riskPerContract > 0) {
      maxContracts = Math.floor(riskAmount / riskPerContract);
      positionTotalRisk = maxContracts * riskPerContract;
    }
  }

  return {
    pnlUSD,
    pnlTicks,
    pnlPoints,
    breakEven,
    riskRewardRatio,
    dollarRisk,
    dollarReward,
    maxContracts,
    positionTotalRisk,
    isValid: hasEntryExit
  };
};