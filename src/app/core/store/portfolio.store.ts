import { Injectable } from "@angular/core"
import { BehaviorSubject, type Observable } from "rxjs"
import { map } from "rxjs/operators"
import type { Investment, PortfolioSummary } from "../models/investment.model"

export interface PortfolioState {
  investments: Investment[]
  loading: boolean
  error: string | null
}

const initialState: PortfolioState = {
  investments: [],
  loading: false,
  error: null,
}

@Injectable({
  providedIn: "root",
})
export class PortfolioStore {
  private state$ = new BehaviorSubject<PortfolioState>(initialState)

  // Selectors
  public readonly investments$: Observable<Investment[]> = this.state$.pipe(map((state) => state.investments))

  public readonly loading$: Observable<boolean> = this.state$.pipe(map((state) => state.loading))

  public readonly error$: Observable<string | null> = this.state$.pipe(map((state) => state.error))

  public readonly portfolioSummary$: Observable<PortfolioSummary> = this.investments$.pipe(
    map((investments) => this.calculatePortfolioSummary(investments)),
  )

  // Get current state
  get state(): PortfolioState {
    return this.state$.value
  }

  // Actions
  setInvestments(investments: Investment[]): void {
    this.updateState({ investments })
  }

  addInvestment(investment: Investment): void {
    const investments = [...this.state.investments, investment]
    this.updateState({ investments })
  }

  updateInvestment(id: string, updates: Partial<Investment>): void {
    const investments = this.state.investments.map((inv) => (inv.id === id ? { ...inv, ...updates } : inv))
    this.updateState({ investments })
  }

  deleteInvestment(id: string): void {
    const investments = this.state.investments.filter((inv) => inv.id !== id)
    this.updateState({ investments })
  }

  setLoading(loading: boolean): void {
    this.updateState({ loading })
  }

  setError(error: string | null): void {
    this.updateState({ error })
  }

  clearError(): void {
    this.updateState({ error: null })
  }

  reset(): void {
    this.state$.next(initialState)
  }

  private updateState(partial: Partial<PortfolioState>): void {
    this.state$.next({ ...this.state, ...partial })
  }

  private calculatePortfolioSummary(investments: Investment[]): PortfolioSummary {
    const totalValue = investments.reduce((sum, inv) => sum + inv.totalValue, 0)
    const totalInvestment = investments.reduce((sum, inv) => sum + inv.quantity * inv.purchasePrice, 0)
    const totalProfitLoss = totalValue - totalInvestment
    const profitLossPercentage = totalInvestment > 0 ? (totalProfitLoss / totalInvestment) * 100 : 0

    const assetAllocationMap = new Map()
    investments.forEach((inv) => {
      const current = assetAllocationMap.get(inv.assetType) || 0
      assetAllocationMap.set(inv.assetType, current + inv.totalValue)
    })

    const assetAllocation = Array.from(assetAllocationMap.entries()).map(([assetType, value]) => ({
      assetType,
      value,
      percentage: totalValue > 0 ? (value / totalValue) * 100 : 0,
    }))

    return {
      totalValue,
      totalInvestment,
      totalProfitLoss,
      profitLossPercentage,
      assetAllocation,
    }
  }
}
