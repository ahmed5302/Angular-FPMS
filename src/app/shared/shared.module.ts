import { NgModule } from "@angular/core"
import { CommonModule } from "@angular/common"
import { RouterModule } from "@angular/router"
import { FormsModule, ReactiveFormsModule } from "@angular/forms"
import { CurrencyFormatterPipe } from "./pipes/currency-formatter.pipe"
import { PercentageFormatterPipe } from "./pipes/percentage-formatter.pipe"
import { LoadingSpinnerComponent } from "./components/loading-spinner/loading-spinner.component"
import { HighlightDirective } from "./directives/highlight.directive"

@NgModule({
  declarations: [CurrencyFormatterPipe, PercentageFormatterPipe, LoadingSpinnerComponent, HighlightDirective],
  imports: [CommonModule, RouterModule, FormsModule, ReactiveFormsModule],
  exports: [
    CommonModule,
    RouterModule,
    FormsModule,
    ReactiveFormsModule,
    CurrencyFormatterPipe,
    PercentageFormatterPipe,
    LoadingSpinnerComponent,
    HighlightDirective,
  ],
})
export class SharedModule {}
