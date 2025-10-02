import { PercentageFormatterPipe } from "./percentage-formatter.pipe"

describe("PercentageFormatterPipe", () => {
  let pipe: PercentageFormatterPipe

  beforeEach(() => {
    pipe = new PercentageFormatterPipe()
  })

  it("create an instance", () => {
    expect(pipe).toBeTruthy()
  })

  it("should format positive percentages correctly", () => {
    expect(pipe.transform(12.5)).toBe("+12.50%")
  })

  it("should format negative percentages correctly", () => {
    expect(pipe.transform(-5.75)).toBe("-5.75%")
  })

  it("should format zero correctly", () => {
    expect(pipe.transform(0)).toBe("+0.00%")
  })

  it("should handle null values", () => {
    expect(pipe.transform(null as any)).toBe("0.00%")
  })

  it("should handle custom decimal places", () => {
    expect(pipe.transform(12.5678, 3)).toBe("+12.568%")
  })
})
