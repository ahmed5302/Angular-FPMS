import { NgModule } from "@angular/core"
import { RouterModule, type Routes } from "@angular/router"
import { SharedModule } from "@app/shared/shared.module"
import { NgChartsModule } from "ng2-charts"
import { DashboardComponent } from "./dashboard.component"
import { PortfolioSummaryComponent } from "./components/portfolio-summary/portfolio-summary.component"
import { PerformanceChartComponent } from "./components/performance-chart/performance-chart.component"
import { AssetAllocationChartComponent } from "./components/asset-allocation-chart/asset-allocation-chart.component"
import { RecentInvestmentsComponent } from "./components/recent-investments/recent-investments.component"

const routes: Routes = [
  {
    path: "",
    component: DashboardComponent,
  },
]

@NgModule({
  declarations: [
    DashboardComponent,
    PortfolioSummaryComponent,
    PerformanceChartComponent,
    AssetAllocationChartComponent,
    RecentInvestmentsComponent,
  ],
  imports: [SharedModule, NgChartsModule, RouterModule.forChild(routes)],
})
export class DashboardModule {}
