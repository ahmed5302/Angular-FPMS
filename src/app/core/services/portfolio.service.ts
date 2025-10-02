import { Injectable } from "@angular/core"
import  { HttpClient } from "@angular/common/http"
import {  Observable, of } from "rxjs"
import { delay, tap, map } from "rxjs/operators"
import {  Investment, AssetType, type PerformanceData } from "../models/investment.model"
import  { PortfolioStore } from "../store/portfolio.store"

@Injectable({
  providedIn: "root",
})
export class PortfolioService {
  constructor(
    private http: HttpClient,
    private store: PortfolioStore,
  ) {
    this.initializeMockData()
  }

  private initializeMockData(): void {
    const mockInvestments = this.getMockInvestments()
    this.store.setInvestments(mockInvestments)
  }

  getInvestments(): Observable<Investment[]> {
    this.store.setLoading(true)
    return of(this.store.state.investments).pipe(
      delay(300),
      tap(() => this.store.setLoading(false)),
    )
  }

  getInvestmentById(id: string): Observable<Investment | undefined> {
    return this.store.investments$.pipe(map((investments) => investments.find((inv) => inv.id === id)))
  }

  addInvestment(
    investment: Omit<Investment, "id" | "currentPrice" | "totalValue" | "profitLoss" | "profitLossPercentage">,
  ): Observable<Investment> {
    this.store.setLoading(true)

    const newInvestment: Investment = {
      ...investment,
      id: this.generateId(),
      currentPrice: this.generateCurrentPrice(investment.purchasePrice),
      totalValue: 0,
      profitLoss: 0,
      profitLossPercentage: 0,
    }

    newInvestment.totalValue = newInvestment.quantity * newInvestment.currentPrice
    newInvestment.profitLoss = newInvestment.totalValue - newInvestment.quantity * newInvestment.purchasePrice
    newInvestment.profitLossPercentage =
      (newInvestment.profitLoss / (newInvestment.quantity * newInvestment.purchasePrice)) * 100

    return of(newInvestment).pipe(
      delay(300),
      tap((inv) => {
        this.store.addInvestment(inv)
        this.store.setLoading(false)
      }),
    )
  }

  updateInvestment(id: string, investment: Partial<Investment>): Observable<Investment> {
    this.store.setLoading(true)

    const currentInvestment = this.store.state.investments.find((inv) => inv.id === id)
    if (!currentInvestment) {
      throw new Error("Investment not found")
    }

    const updatedInvestment = { ...currentInvestment, ...investment }

    return of(updatedInvestment).pipe(
      delay(300),
      tap((inv) => {
        this.store.updateInvestment(id, inv)
        this.store.setLoading(false)
      }),
    )
  }

  deleteInvestment(id: string): Observable<void> {
    this.store.setLoading(true)

    return of(void 0).pipe(
      delay(300),
      tap(() => {
        this.store.deleteInvestment(id)
        this.store.setLoading(false)
      }),
    )
  }

  getPortfolioSummary(): Observable<any> {
    return this.store.portfolioSummary$
  }

  getPerformanceData(): Observable<PerformanceData[]> {
    const mockData: PerformanceData[] = []
    const today = new Date()

    for (let i = 11; i >= 0; i--) {
      const date = new Date(today)
      date.setMonth(date.getMonth() - i)
      mockData.push({
        date: date.toLocaleDateString("en-US", { month: "short", year: "numeric" }),
        value: 50000 + Math.random() * 30000 + i * 2000,
      })
    }

    return of(mockData).pipe(delay(300))
  }

  private getMockInvestments(): Investment[] {
    return [
      {
        id: "1",
        assetType: AssetType.STOCKS,
        assetName: "Apple Inc.",
        quantity: 50,
        purchasePrice: 150,
        currentPrice: 175,
        purchaseDate: new Date("2023-01-15"),
        totalValue: 8750,
        profitLoss: 1250,
        profitLossPercentage: 16.67,
      },
      {
        id: "2",
        assetType: AssetType.STOCKS,
        assetName: "Microsoft Corp.",
        quantity: 30,
        purchasePrice: 300,
        currentPrice: 350,
        purchaseDate: new Date("2023-03-20"),
        totalValue: 10500,
        profitLoss: 1500,
        profitLossPercentage: 16.67,
      },
      {
        id: "3",
        assetType: AssetType.ETF,
        assetName: "Vanguard S&P 500",
        quantity: 100,
        purchasePrice: 400,
        currentPrice: 450,
        purchaseDate: new Date("2023-02-10"),
        totalValue: 45000,
        profitLoss: 5000,
        profitLossPercentage: 12.5,
      },
      {
        id: "4",
        assetType: AssetType.BONDS,
        assetName: "US Treasury Bonds",
        quantity: 20,
        purchasePrice: 1000,
        currentPrice: 1050,
        purchaseDate: new Date("2023-04-05"),
        totalValue: 21000,
        profitLoss: 1000,
        profitLossPercentage: 5,
      },
      {
        id: "5",
        assetType: AssetType.CRYPTOCURRENCY,
        assetName: "Bitcoin",
        quantity: 0.5,
        purchasePrice: 40000,
        currentPrice: 45000,
        purchaseDate: new Date("2023-05-12"),
        totalValue: 22500,
        profitLoss: 2500,
        profitLossPercentage: 12.5,
      },
    ]
  }

  private generateId(): string {
    return Math.random().toString(36).substr(2, 9)
  }

  private generateCurrentPrice(purchasePrice: number): number {
    const variation = (Math.random() - 0.5) * 0.3
    return purchasePrice * (1 + variation)
  }
}
