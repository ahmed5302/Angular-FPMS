export enum AssetType {
  STOCKS = "Stocks",
  BONDS = "Bonds",
  MUTUAL_FUNDS = "Mutual Funds",
  ETF = "ETF",
  REAL_ESTATE = "Real Estate",
  CRYPTOCURRENCY = "Cryptocurrency",
  COMMODITIES = "Commodities",
}

export interface Investment {
  id: string
  assetType: AssetType
  assetName: string
  quantity: number
  purchasePrice: number
  currentPrice: number
  purchaseDate: Date
  totalValue: number
  profitLoss: number
  profitLossPercentage: number
}

export interface PortfolioSummary {
  totalValue: number
  totalInvestment: number
  totalProfitLoss: number
  profitLossPercentage: number
  assetAllocation: AssetAllocation[]
}

export interface AssetAllocation {
  assetType: AssetType
  value: number
  percentage: number
}

export interface PerformanceData {
  date: string
  value: number
}
