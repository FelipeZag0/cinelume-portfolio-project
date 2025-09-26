import { Component, Input } from "@angular/core"
import { CommonModule } from "@angular/common"
import { RouterLink } from "@angular/router"
import type { TMDbMovieDto } from "../../../../core/models/movie.model"
import { MovieService } from "../../../../core/services/movie.service"

@Component({
  selector: "app-movie-card",
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: "./movie-card.component.html",
  styleUrls: ["./movie-card.component.scss"]
})
export class MovieCardComponent {
  @Input() movie!: TMDbMovieDto

  constructor(private movieService: MovieService) {}

  getImageUrl(path: string): string {
    return this.movieService.getImageUrl(path)
  }

  getYear(dateString: string): string {
    if (!dateString) return ""
    return new Date(dateString).getFullYear().toString()
  }

  getShortOverview(overview: string): string {
    if (!overview) return "Sem descrição disponível."
    return overview.length > 120 ? overview.substring(0, 120) + "..." : overview
  }

  onImageError(event: any): void {
    event.target.src = "/abstract-movie-poster.png"
  }
}
