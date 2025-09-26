import { Component, Input } from '@angular/core';
import { MovieSummary } from '../../../shared/models/movie.models';

@Component({
  selector: 'app-movie-card',
  templateUrl: './movie-card.component.html',
  standalone: false
})
export class MovieCardComponent {
  @Input() movie!: MovieSummary;
  private imageBaseUrl = 'https://image.tmdb.org/t/p/w500';

  getPosterUrl(): string {
    return this.imageBaseUrl + this.movie.poster_path;
  }
}