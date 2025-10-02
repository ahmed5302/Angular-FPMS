import type { AssetType } from "./investment.model"

export interface InvestmentFormData {
  assetType: AssetType | null
  assetName: string
  quantity: number | null
  purchasePrice: number | null
  purchaseDate: Date | null
}
