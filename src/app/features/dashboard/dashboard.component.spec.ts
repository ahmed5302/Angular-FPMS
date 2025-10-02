import { type ComponentFixture, TestBed } from "@angular/core/testing"
import { HttpClientTestingModule } from "@angular/common/http/testing"
import { DashboardComponent } from "./dashboard.component"
import { PortfolioService } from "@core/services/portfolio.service"
import { SharedModule } from "@app/shared/shared.module"
import { NO_ERRORS_SCHEMA } from "@angular/core"
import { spyOn } from "jasmine"

describe("DashboardComponent", () => {
  let component: DashboardComponent
  let fixture: ComponentFixture<DashboardComponent>

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DashboardComponent],
      imports: [HttpClientTestingModule, SharedModule],
      providers: [PortfolioService],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents()

    fixture = TestBed.createComponent(DashboardComponent)
    component = fixture.componentInstance
    fixture.detectChanges()
  })

  it("should create", () => {
    expect(component).toBeTruthy()
  })

  it("should load dashboard data on init", () => {
    spyOn(component, "loadDashboardData")
    component.ngOnInit()
    expect(component.loadDashboardData).toHaveBeenCalled()
  })

  it("should set loading to false after data loads", (done) => {
    component.loadDashboardData()
    expect(component.isLoading).toBe(true)

    setTimeout(() => {
      expect(component.isLoading).toBe(false)
      done()
    }, 600)
  })
})
