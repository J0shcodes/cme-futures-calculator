export type ContractKey = 'ES' | 'NQ' | 'CL' | 'GC' | 'ZB';
export type TradeDirection = 'Long' | 'Short';

export interface ContractSpec {
  name: string;
  tickSize: number;
  tickValue: number;
  pointValue: number;
  contractUnit: string;
  decimals: number;
}

export interface TradeState {
  direction: TradeDirection;
  entryPrice: string;
  exitPrice: string;
  quantity: string;
  commission: string;
  stopLoss: string;
  targetPrice: string;
  accountSize: string;
  maxRiskPercent: string;
}

export interface ValidationErrors {
  entryPrice?: string;
  exitPrice?: string;
  stopLoss?: string;
  targetPrice?: string;
}

export interface CalculationResults {
  pnlUSD: number;
  pnlTicks: number;
  pnlPoints: number;
  breakEven: number;
  riskRewardRatio: number | null;
  dollarRisk: number;
  dollarReward: number;
  maxContracts: number;
  positionTotalRisk: number;
  isValid: boolean;
}