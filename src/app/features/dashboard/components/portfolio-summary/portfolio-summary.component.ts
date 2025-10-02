import { Component, Input } from "@angular/core"
import type { PortfolioSummary } from "@core/models/investment.model"

@Component({
  selector: "app-portfolio-summary",
  templateUrl: "./portfolio-summary.component.html",
  styleUrls: ["./portfolio-summary.component.scss"],
})
export class PortfolioSummaryComponent {
  @Input() summary: PortfolioSummary | null = null

  get profitLossType(): "positive" | "negative" | "neutral" {
    if (!this.summary) return "neutral"
    return this.summary.totalProfitLoss > 0 ? "positive" : this.summary.totalProfitLoss < 0 ? "negative" : "neutral"
  }
}
