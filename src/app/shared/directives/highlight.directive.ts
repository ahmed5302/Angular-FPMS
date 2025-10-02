import { Directive, ElementRef, Input, OnInit,  Renderer2 } from "@angular/core"

@Directive({
  selector: "[appHighlight]",
})
export class HighlightDirective implements OnInit {
  @Input() appHighlight: "positive" | "negative" | "neutral" = "neutral"

  constructor(
    private el: ElementRef,
    private renderer: Renderer2,
  ) {}

  ngOnInit(): void {
    let color: string

    switch (this.appHighlight) {
      case "positive":
        color = "#10b981"
        break
      case "negative":
        color = "#ef4444"
        break
      default:
        color = "#64748b"
    }

    this.renderer.setStyle(this.el.nativeElement, "color", color)
    this.renderer.setStyle(this.el.nativeElement, "font-weight", "600")
  }
}
