import { Component,  OnInit } from "@angular/core"
import  { Observable } from "rxjs"
import  { PortfolioService } from "@core/services/portfolio.service"
import  { Investment, PortfolioSummary, PerformanceData } from "@core/models/investment.model"

@Component({
  selector: "app-dashboard",
  templateUrl: "./dashboard.component.html",
  styleUrls: ["./dashboard.component.scss"],
})
export class DashboardComponent implements OnInit {
  portfolioSummary$!: Observable<PortfolioSummary>
  performanceData$!: Observable<PerformanceData[]>
  recentInvestments$!: Observable<Investment[]>
  isLoading = true

  constructor(private portfolioService: PortfolioService) {}

  ngOnInit(): void {
    this.loadDashboardData()
  }

  loadDashboardData(): void {
    this.isLoading = true
    this.portfolioSummary$ = this.portfolioService.getPortfolioSummary()
    this.performanceData$ = this.portfolioService.getPerformanceData()
    this.recentInvestments$ = this.portfolioService.getInvestments()

    setTimeout(() => {
      this.isLoading = false
    }, 500)
  }
}
