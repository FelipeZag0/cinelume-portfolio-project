import { Component, Input } from "@angular/core"
import { CommonModule } from "@angular/common"

@Component({
  selector: "app-loading-skeleton",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./loading-skeleton.component.html",
  styleUrls: ["./loading-skeleton.component.scss"]
})
export class LoadingSkeletonComponent {
  @Input() type: "movie-card" | "movie-grid" | "list-card" | "text" | "circle" | "block" = "block"
  @Input() count = 8
  @Input() width = "100%"
  @Input() height = "20px"
  @Input() size = "40px"

  getArray(count: number): number[] {
    return Array(count)
      .fill(0)
      .map((_, i) => i)
  }
}
