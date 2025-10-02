import { Component, EventEmitter, Input, Output } from "@angular/core"
import type { Investment } from "@core/models/investment.model"

@Component({
  selector: "app-investment-list",
  templateUrl: "./investment-list.component.html",
  styleUrls: ["./investment-list.component.scss"],
})
export class InvestmentListComponent {
  @Input() investments: Investment[] | null = null
  @Output() deleteInvestment = new EventEmitter<string>()

  getProfitLossType(profitLoss: number): "positive" | "negative" | "neutral" {
    return profitLoss > 0 ? "positive" : profitLoss < 0 ? "negative" : "neutral"
  }

  onDelete(id: string): void {
    this.deleteInvestment.emit(id)
  }
}
