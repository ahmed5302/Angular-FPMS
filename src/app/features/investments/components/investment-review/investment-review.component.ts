import { Component, EventEmitter, Input, Output } from "@angular/core"
import  { InvestmentFormData } from "@core/models/form-data.model"

@Component({
  selector: "app-investment-review",
  templateUrl: "./investment-review.component.html",
  styleUrls: ["./investment-review.component.scss"],
})
export class InvestmentReviewComponent {
  @Input() formData!: InvestmentFormData
  @Output() confirm = new EventEmitter<boolean>()

  get totalInvestment(): number {
    if (!this.formData.quantity || !this.formData.purchasePrice) return 0
    return this.formData.quantity * this.formData.purchasePrice
  }

  onConfirm(): void {
    this.confirm.emit(true)
  }

  onEdit(): void {
    this.confirm.emit(false)
  }
}
