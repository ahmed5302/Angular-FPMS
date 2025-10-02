import { Component,  OnInit } from "@angular/core"
import  { Observable } from "rxjs"
import  { PortfolioService } from "@core/services/portfolio.service"
import  { Investment } from "@core/models/investment.model"
import  { InvestmentFormData } from "@core/models/form-data.model"

@Component({
  selector: "app-investments",
  templateUrl: "./investments.component.html",
  styleUrls: ["./investments.component.scss"],
})
export class InvestmentsComponent implements OnInit {
  investments$!: Observable<Investment[]>
  showForm = false
  showReview = false
  reviewData: InvestmentFormData | null = null

  constructor(private portfolioService: PortfolioService) {}

  ngOnInit(): void {
    this.loadInvestments()
  }

  loadInvestments(): void {
    this.investments$ = this.portfolioService.getInvestments()
  }

  toggleForm(): void {
    this.showForm = !this.showForm
    if (!this.showForm) {
      this.showReview = false
      this.reviewData = null
    }
  }

  onFormSubmit(formData: InvestmentFormData): void {
    this.reviewData = formData
    this.showReview = true
  }

  onReviewConfirm(confirmed: boolean): void {
    if (confirmed && this.reviewData) {
      const investment = {
        assetType: this.reviewData.assetType!,
        assetName: this.reviewData.assetName,
        quantity: this.reviewData.quantity!,
        purchasePrice: this.reviewData.purchasePrice!,
        purchaseDate: this.reviewData.purchaseDate!,
      }

      this.portfolioService.addInvestment(investment).subscribe({
        next: () => {
          this.showForm = false
          this.showReview = false
          this.reviewData = null
          this.loadInvestments()
        },
        error: (error) => {
          console.error("Error adding investment:", error)
        },
      })
    } else {
      this.showReview = false
    }
  }

  onDeleteInvestment(id: string): void {
    if (confirm("Are you sure you want to delete this investment?")) {
      this.portfolioService.deleteInvestment(id).subscribe({
        next: () => {
          this.loadInvestments()
        },
        error: (error) => {
          console.error("Error deleting investment:", error)
        },
      })
    }
  }
}
