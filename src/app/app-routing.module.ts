import { NgModule } from "@angular/core"
import { RouterModule,  Routes } from "@angular/router"

const routes: Routes = [
  {
    path: "",
    redirectTo: "/dashboard",
    pathMatch: "full",
  },
  {
    path: "dashboard",
    loadChildren: () => import("./features/dashboard/dashboard.module").then((m) => m.DashboardModule),
  },
  {
    path: "investments",
    loadChildren: () => import("./features/investments/investments.module").then((m) => m.InvestmentsModule),
  },
  {
    path: "portfolio",
    loadChildren: () => import("./features/portfolio/portfolio.module").then((m) => m.PortfolioModule),
  },
  {
    path: "**",
    redirectTo: "/dashboard",
  },
]

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
