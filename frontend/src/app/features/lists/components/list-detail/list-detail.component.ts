import { Component, type OnInit, signal } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Router, RouterLink } from "@angular/router";
import { ListService } from "../../../../core/services/list.service";
import { MovieService } from "../../../../core/services/movie.service";
import type {
  MovieListResponse,
  TMDbMovieDto,
} from "../../../../core/models/movie.model";
import { forkJoin, of } from "rxjs";
import { catchError, switchMap } from "rxjs/operators";

@Component({
  selector: "app-list-detail",
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: "./list-detail.component.html",
  styleUrls: ["./list-detail.component.scss"],
})
export class ListDetailComponent implements OnInit {
  list = signal<MovieListResponse | null>(null);
  movieDetails = signal<TMDbMovieDto[]>([]);
  isLoading = signal(false);
  errorMessage = signal("");

  constructor(
    private router: Router,
    private listService: ListService,
    private movieService: MovieService
  ) {}

  ngOnInit(): void {
    this.loadDefaultList();
  }

  loadDefaultList(): void {
    this.isLoading.set(true);
    this.errorMessage.set("");

    this.listService
      .getDefaultList()
      .pipe(
        switchMap((currentList: MovieListResponse) => {
          this.list.set(currentList);
          if (currentList.movies && currentList.movies.length > 0) {
            const movieRequests = currentList.movies.map((movie) =>
              this.movieService.getMovieDetails(movie.tmdbId).pipe(
                catchError((error) => {
                  console.error(`Error loading movie ${movie.tmdbId}:`, error);
                  return of(null);
                })
              )
            );
            return forkJoin(movieRequests);
          } else {
            return of([]);
          }
        })
      )
      .subscribe({
        next: (movies: (TMDbMovieDto | null)[]) => {
          const validMovies = movies.filter(
            (movie): movie is TMDbMovieDto => movie !== null
          );
          this.movieDetails.set(validMovies);
          this.isLoading.set(false);
        },
        error: (error: any) => {
          this.isLoading.set(false);
          this.handleError(error);
        },
      });
  }

  removeMovie(tmdbId: number, movieTitle: string): void {
    if (confirm(`Remover "${movieTitle}" da sua lista?`)) {
      this.listService.removeMovie(tmdbId).subscribe({
        next: () => {
          this.movieDetails.update((movies) =>
            movies.filter((movie) => movie.id !== tmdbId)
          );
          this.list.update((currentList) => {
            if (!currentList) return null;
            return {
              ...currentList,
              movies: currentList.movies.filter(
                (movie) => movie.tmdbId !== tmdbId
              ),
            };
          });
        },
        error: (error: any) => {
          this.handleError(error);
          alert("Erro ao remover o filme. Tente novamente.");
        },
      });
    }
  }

  getImageUrl(path: string): string {
    return this.movieService.getImageUrl(path);
  }

  getYear(dateString: string): string {
    if (!dateString) return "";
    return new Date(dateString).getFullYear().toString();
  }

  onImageError(event: any): void {
    event.target.src = "/placeholder.svg?key=movie-poster";
  }

  private handleError(error: any): void {
    if (error.status === 404) {
      this.errorMessage.set("Lista não encontrada.");
    } else if (error.status === 0) {
      this.errorMessage.set("Erro de conexão. Verifique sua internet.");
    } else if (error.status === 401) {
      this.errorMessage.set("Sessão expirada. Faça login novamente.");
    } else if (error.status >= 500) {
      this.errorMessage.set("Erro interno do servidor. Tente novamente.");
    } else {
      this.errorMessage.set("Erro ao carregar a lista. Tente novamente.");
    }
  }
}
