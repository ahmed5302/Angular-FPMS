import { Pipe, type PipeTransform } from "@angular/core"

@Pipe({
  name: "currencyFormatter",
})
export class CurrencyFormatterPipe implements PipeTransform {
  transform(value: number, currencySymbol = "$"): string {
    if (value === null || value === undefined) {
      return `${currencySymbol}0.00`
    }

    const isNegative = value < 0
    const absoluteValue = Math.abs(value)

    const formatted = absoluteValue.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })

    return isNegative ? `-${currencySymbol}${formatted}` : `${currencySymbol}${formatted}`
  }
}
