import { NgModule } from "@angular/core"
import { RouterModule, type Routes } from "@angular/router"
import { SharedModule } from "@app/shared/shared.module"
import { PortfolioComponent } from "./portfolio.component"
import { AssetBreakdownComponent } from "./components/asset-breakdown/asset-breakdown.component"
import { PerformanceMetricsComponent } from "./components/performance-metrics/performance-metrics.component"

const routes: Routes = [
  {
    path: "",
    component: PortfolioComponent,
  },
]

@NgModule({
  declarations: [PortfolioComponent, AssetBreakdownComponent, PerformanceMetricsComponent],
  imports: [SharedModule, RouterModule.forChild(routes)],
})
export class PortfolioModule {}
