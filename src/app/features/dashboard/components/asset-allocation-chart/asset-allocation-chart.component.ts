import { Component, Input, type OnChanges, type SimpleChanges } from "@angular/core"
import type { ChartConfiguration } from "chart.js"
import type { PortfolioSummary } from "@core/models/investment.model"

@Component({
  selector: "app-asset-allocation-chart",
  templateUrl: "./asset-allocation-chart.component.html",
  styleUrls: ["./asset-allocation-chart.component.scss"],
})
export class AssetAllocationChartComponent implements OnChanges {
  @Input() summary: PortfolioSummary | null = null

  public doughnutChartData: ChartConfiguration<"doughnut">["data"] = {
    labels: [],
    datasets: [
      {
        data: [],
        backgroundColor: ["#2563eb", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#ec4899", "#06b6d4"],
        borderWidth: 2,
        borderColor: "#ffffff",
      },
    ],
  }

  public doughnutChartOptions: ChartConfiguration<"doughnut">["options"] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: "right",
      },
      tooltip: {
        callbacks: {
          label: (context) => {
            const label = context.label || ""
            const value = context.parsed || 0
            const percentage = context.dataset.data.reduce((a: number, b: number) => a + b, 0)
            const percent = ((value / percentage) * 100).toFixed(2)
            return `${label}: $${value.toLocaleString("en-US", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })} (${percent}%)`
          },
        },
      },
    },
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes["summary"] && this.summary) {
      this.updateChartData()
    }
  }

  private updateChartData(): void {
    if (!this.summary || !this.summary.assetAllocation) return

    this.doughnutChartData.labels = this.summary.assetAllocation.map((a) => a.assetType)
    this.doughnutChartData.datasets[0].data = this.summary.assetAllocation.map((a) => a.value)
  }
}
