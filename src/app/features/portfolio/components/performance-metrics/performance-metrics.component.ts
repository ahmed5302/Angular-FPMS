import { Component, Input } from "@angular/core"
import type { PortfolioSummary } from "@core/models/investment.model"

@Component({
  selector: "app-performance-metrics",
  templateUrl: "./performance-metrics.component.html",
  styleUrls: ["./performance-metrics.component.scss"],
})
export class PerformanceMetricsComponent {
  @Input() summary: PortfolioSummary | null = null

  get returnOnInvestment(): number {
    if (!this.summary || this.summary.totalInvestment === 0) return 0
    return (this.summary.totalProfitLoss / this.summary.totalInvestment) * 100
  }

  get profitLossType(): "positive" | "negative" | "neutral" {
    if (!this.summary) return "neutral"
    return this.summary.totalProfitLoss > 0 ? "positive" : this.summary.totalProfitLoss < 0 ? "negative" : "neutral"
  }
}
