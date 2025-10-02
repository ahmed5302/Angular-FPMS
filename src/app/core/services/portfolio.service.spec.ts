import { TestBed } from "@angular/core/testing"
import { HttpClientTestingModule } from "@angular/common/http/testing"
import { PortfolioService } from "./portfolio.service"
import { PortfolioStore } from "../store/portfolio.store"
import { AssetType } from "../models/investment.model"

describe("PortfolioService", () => {
  let service: PortfolioService
  let store: PortfolioStore

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [PortfolioService, PortfolioStore],
    })
    service = TestBed.inject(PortfolioService)
    store = TestBed.inject(PortfolioStore)
  })

  it("should be created", () => {
    expect(service).toBeTruthy()
  })

  it("should initialize with mock data", () => {
    expect(store.state.investments.length).toBeGreaterThan(0)
  })

  it("should get investments", (done) => {
    service.getInvestments().subscribe((investments) => {
      expect(investments).toBeDefined()
      expect(Array.isArray(investments)).toBe(true)
      done()
    })
  })

  it("should add investment", (done) => {
    const newInvestment = {
      assetType: AssetType.STOCKS,
      assetName: "Test Stock",
      quantity: 10,
      purchasePrice: 100,
      purchaseDate: new Date(),
    }

    const initialCount = store.state.investments.length

    service.addInvestment(newInvestment).subscribe((investment) => {
      expect(investment).toBeDefined()
      expect(investment.assetName).toBe("Test Stock")
      expect(store.state.investments.length).toBe(initialCount + 1)
      done()
    })
  })

  it("should delete investment", (done) => {
    const initialCount = store.state.investments.length
    const firstInvestmentId = store.state.investments[0].id

    service.deleteInvestment(firstInvestmentId).subscribe(() => {
      expect(store.state.investments.length).toBe(initialCount - 1)
      done()
    })
  })

  it("should calculate portfolio summary", (done) => {
    service.getPortfolioSummary().subscribe((summary) => {
      expect(summary).toBeDefined()
      expect(summary.totalValue).toBeGreaterThan(0)
      expect(summary.totalInvestment).toBeGreaterThan(0)
      expect(summary.assetAllocation).toBeDefined()
      expect(Array.isArray(summary.assetAllocation)).toBe(true)
      done()
    })
  })

  it("should get performance data", (done) => {
    service.getPerformanceData().subscribe((data) => {
      expect(data).toBeDefined()
      expect(Array.isArray(data)).toBe(true)
      expect(data.length).toBe(12)
      done()
    })
  })
})
