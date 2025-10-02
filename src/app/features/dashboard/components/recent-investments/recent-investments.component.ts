import { Component, Input } from "@angular/core"
import type { Investment } from "@core/models/investment.model"

@Component({
  selector: "app-recent-investments",
  templateUrl: "./recent-investments.component.html",
  styleUrls: ["./recent-investments.component.scss"],
})
export class RecentInvestmentsComponent {
  @Input() investments: Investment[] | null = null

  get recentInvestments(): Investment[] {
    if (!this.investments) return []
    return this.investments.slice(0, 5)
  }

  getProfitLossType(profitLoss: number): "positive" | "negative" | "neutral" {
    return profitLoss > 0 ? "positive" : profitLoss < 0 ? "negative" : "neutral"
  }
}
