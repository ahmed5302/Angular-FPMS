import { Component,  OnInit } from "@angular/core"
import  { Observable } from "rxjs"
import  { PortfolioService } from "@core/services/portfolio.service"
import  { Investment, PortfolioSummary } from "@core/models/investment.model"

@Component({
  selector: "app-portfolio",
  templateUrl: "./portfolio.component.html",
  styleUrls: ["./portfolio.component.scss"],
})
export class PortfolioComponent implements OnInit {
  portfolioSummary$!: Observable<PortfolioSummary>
  investments$!: Observable<Investment[]>
  isLoading = true

  constructor(private portfolioService: PortfolioService) {}

  ngOnInit(): void {
    this.loadPortfolioData()
  }

  loadPortfolioData(): void {
    this.isLoading = true
    this.portfolioSummary$ = this.portfolioService.getPortfolioSummary()
    this.investments$ = this.portfolioService.getInvestments()

    setTimeout(() => {
      this.isLoading = false
    }, 500)
  }
}
