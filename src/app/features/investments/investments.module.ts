import { NgModule } from "@angular/core"
import { RouterModule, type Routes } from "@angular/router"
import { SharedModule } from "@app/shared/shared.module"
import { InvestmentsComponent } from "./investments.component"
import { InvestmentFormComponent } from "./components/investment-form/investment-form.component"
import { InvestmentListComponent } from "./components/investment-list/investment-list.component"
import { InvestmentReviewComponent } from "./components/investment-review/investment-review.component"

const routes: Routes = [
  {
    path: "",
    component: InvestmentsComponent,
  },
]

@NgModule({
  declarations: [InvestmentsComponent, InvestmentFormComponent, InvestmentListComponent, InvestmentReviewComponent],
  imports: [SharedModule, RouterModule.forChild(routes)],
})
export class InvestmentsModule {}
