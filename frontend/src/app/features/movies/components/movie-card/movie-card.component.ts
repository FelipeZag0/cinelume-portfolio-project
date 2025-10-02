import { Component, Input } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterLink } from "@angular/router";
import type { TMDbMovieDto } from "../../../../core/models/movie.model";
import { MovieService } from "../../../../core/services/movie.service";

@Component({
  selector: "app-movie-card",
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: "./movie-card.component.html",
  styleUrls: ["./movie-card.component.scss"],
})
export class MovieCardComponent {
  @Input() movie!: TMDbMovieDto;

  constructor(private movieService: MovieService) {}

  getImageUrl(path: string): string {
    return this.movieService.getImageUrl(path, "w500");
  }

  onImageError(event: any): void {
    event.target.src = "/abstract-movie-poster.png";
  }
}
