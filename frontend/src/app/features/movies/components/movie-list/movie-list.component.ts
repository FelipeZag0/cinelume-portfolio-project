import { Component, OnInit, signal, inject } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterLink } from "@angular/router";
import { FormsModule } from "@angular/forms";
import { MovieCardComponent } from "../movie-card/movie-card.component";
import { LoadingSkeletonComponent } from "../../../../shared/components/loading-skeleton/loading-skeleton.component";
import { IntersectionObserverDirective } from "../../../../shared/directives/intersection-observer.directive";
import { MovieService } from "../../../../core/services/movie.service";

@Component({
  selector: "app-movie-list",
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    FormsModule,
    MovieCardComponent,
    LoadingSkeletonComponent,
    IntersectionObserverDirective,
  ],
  templateUrl: "./movie-list.component.html",
  styleUrls: ["./movie-list.component.scss"],
})
export class MovieListComponent implements OnInit {
  private movieService = inject(MovieService);

  popularMovies = signal<any[]>([]);
  isLoading = signal(false);
  errorMessage = signal("");

  ngOnInit(): void {
    this.loadPopularMovies();
  }

  loadPopularMovies(): void {
    this.isLoading.set(true);
    this.errorMessage.set("");

    this.movieService.getPopularMovies(1).subscribe({
      next: (response: any) => {
        this.popularMovies.set(response.results);
        this.isLoading.set(false);
      },
      error: (error: any) => {
        this.isLoading.set(false);
        this.handleError(error);
      },
    });
  }

  retryLoad(): void {
    this.loadPopularMovies();
  }
  
  onMovieCardVisible(isVisible: boolean, index: number): void {
    if (isVisible) {
      setTimeout(() => {}, index * 50);
    }
  }

  private handleError(error: any): void {
    this.errorMessage.set("Erro ao carregar filmes. Tente novamente.");
    console.error(error);
  }
}