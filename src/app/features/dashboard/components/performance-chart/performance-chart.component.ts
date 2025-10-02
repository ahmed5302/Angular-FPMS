import { Component, Input, type OnChanges, type SimpleChanges } from "@angular/core"
import type { ChartConfiguration } from "chart.js"
import type { PerformanceData } from "@core/models/investment.model"

@Component({
  selector: "app-performance-chart",
  templateUrl: "./performance-chart.component.html",
  styleUrls: ["./performance-chart.component.scss"],
})
export class PerformanceChartComponent implements OnChanges {
  @Input() data: PerformanceData[] | null = null

  public lineChartData: ChartConfiguration<"line">["data"] = {
    labels: [],
    datasets: [
      {
        data: [],
        label: "Portfolio Value",
        fill: true,
        tension: 0.4,
        borderColor: "#2563eb",
        backgroundColor: "rgba(37, 99, 235, 0.1)",
        pointBackgroundColor: "#2563eb",
        pointBorderColor: "#fff",
        pointHoverBackgroundColor: "#fff",
        pointHoverBorderColor: "#2563eb",
        pointRadius: 4,
        pointHoverRadius: 6,
      },
    ],
  }

  public lineChartOptions: ChartConfiguration<"line">["options"] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: "top",
      },
      tooltip: {
        mode: "index",
        intersect: false,
        callbacks: {
          label: (context) => {
            let label = context.dataset.label || ""
            if (label) {
              label += ": "
            }
            if (context.parsed.y !== null) {
              label +=
                "$" +
                context.parsed.y.toLocaleString("en-US", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })
            }
            return label
          },
        },
      },
    },
    scales: {
      y: {
        beginAtZero: false,
        ticks: {
          callback: (value) => {
            return "$" + Number(value).toLocaleString("en-US")
          },
        },
      },
    },
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes["data"] && this.data) {
      this.updateChartData()
    }
  }

  private updateChartData(): void {
    if (!this.data) return

    this.lineChartData.labels = this.data.map((d) => d.date)
    this.lineChartData.datasets[0].data = this.data.map((d) => d.value)
  }
}
