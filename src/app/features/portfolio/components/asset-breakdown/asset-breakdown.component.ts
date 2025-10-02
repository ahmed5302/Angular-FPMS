import { Component, Input } from "@angular/core"
import type { Investment, PortfolioSummary } from "@core/models/investment.model"

@Component({
  selector: "app-asset-breakdown",
  templateUrl: "./asset-breakdown.component.html",
  styleUrls: ["./asset-breakdown.component.scss"],
})
export class AssetBreakdownComponent {
  @Input() summary: PortfolioSummary | null = null
  @Input() investments: Investment[] | null = null

  getInvestmentsByAssetType(assetType: string): Investment[] {
    if (!this.investments) return []
    return this.investments.filter((inv) => inv.assetType === assetType)
  }

  getProfitLossType(profitLoss: number): "positive" | "negative" | "neutral" {
    return profitLoss > 0 ? "positive" : profitLoss < 0 ? "negative" : "neutral"
  }
}
