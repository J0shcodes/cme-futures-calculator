import { ContractSpec, ContractKey } from './types';

export const CONTRACT_SPECS: Record<ContractKey, ContractSpec> = {
  ES: {
    name: "E-mini S&P 500",
    tickSize: 0.25,
    tickValue: 12.50,
    pointValue: 50.00,
    contractUnit: "$50 × S&P 500 Index",
    decimals: 2
  },
  NQ: {
    name: "E-mini NASDAQ-100",
    tickSize: 0.25,
    tickValue: 5.00,
    pointValue: 20.00,
    contractUnit: "$20 × NASDAQ-100 Index",
    decimals: 2
  },
  CL: {
    name: "Crude Oil Futures",
    tickSize: 0.01,
    tickValue: 10.00,
    pointValue: 1000.00,
    contractUnit: "1,000 barrels",
    decimals: 2
  },
  GC: {
    name: "Gold Futures",
    tickSize: 0.10,
    tickValue: 10.00,
    pointValue: 100.00,
    contractUnit: "100 troy ounces",
    decimals: 1
  },
  ZB: {
    name: "30-Year Treasury Bond",
    tickSize: 0.03125,
    tickValue: 31.25,
    pointValue: 1000.00,
    contractUnit: "$100,000 face value",
    decimals: 5
  }
};

export const DEFAULT_TRADE_STATE = {
  direction: 'Long' as const,
  entryPrice: '',
  exitPrice: '',
  quantity: '1',
  commission: '0',
  stopLoss: '',
  targetPrice: '',
  accountSize: '50000',
  maxRiskPercent: '2'
};