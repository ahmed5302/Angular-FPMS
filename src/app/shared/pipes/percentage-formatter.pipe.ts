import { Pipe, type PipeTransform } from "@angular/core"

@Pipe({
  name: "percentageFormatter",
})
export class PercentageFormatterPipe implements PipeTransform {
  transform(value: number, decimals = 2): string {
    if (value === null || value === undefined) {
      return "0.00%"
    }

    const isNegative = value < 0
    const absoluteValue = Math.abs(value)
    const formatted = absoluteValue.toFixed(decimals)

    return isNegative ? `-${formatted}%` : `+${formatted}%`
  }
}
