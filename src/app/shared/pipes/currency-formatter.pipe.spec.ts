import { CurrencyFormatterPipe } from "./currency-formatter.pipe"

describe("CurrencyFormatterPipe", () => {
  let pipe: CurrencyFormatterPipe

  beforeEach(() => {
    pipe = new CurrencyFormatterPipe()
  })

  it("create an instance", () => {
    expect(pipe).toBeTruthy()
  })

  it("should format positive numbers correctly", () => {
    expect(pipe.transform(1234.56)).toBe("$1,234.56")
  })

  it("should format negative numbers correctly", () => {
    expect(pipe.transform(-1234.56)).toBe("-$1,234.56")
  })

  it("should format zero correctly", () => {
    expect(pipe.transform(0)).toBe("$0.00")
  })

  it("should handle null values", () => {
    expect(pipe.transform(null as any)).toBe("$0.00")
  })

  it("should handle undefined values", () => {
    expect(pipe.transform(undefined as any)).toBe("$0.00")
  })

  it("should use custom currency symbol", () => {
    expect(pipe.transform(100, "€")).toBe("€100.00")
  })
})
