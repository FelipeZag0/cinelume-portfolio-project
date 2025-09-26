import { Directive, ElementRef, EventEmitter, Input, type OnDestroy, type OnInit, Output } from "@angular/core"

@Directive({
  selector: "[appIntersectionObserver]",
  standalone: true,
})
export class IntersectionObserverDirective implements OnInit, OnDestroy {
  @Input() threshold = 0.1
  @Input() rootMargin = "0px"
  @Output() intersecting = new EventEmitter<boolean>()

  private observer?: IntersectionObserver

  constructor(private elementRef: ElementRef) {}

  ngOnInit(): void {
    if ("IntersectionObserver" in window) {
      this.observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            this.intersecting.emit(entry.isIntersecting)

            if (entry.isIntersecting) {
              entry.target.classList.add("animate-in")
            }
          })
        },
        {
          threshold: this.threshold,
          rootMargin: this.rootMargin,
        },
      )

      this.observer.observe(this.elementRef.nativeElement)
    }
  }

  ngOnDestroy(): void {
    if (this.observer) {
      this.observer.disconnect()
    }
  }
}
