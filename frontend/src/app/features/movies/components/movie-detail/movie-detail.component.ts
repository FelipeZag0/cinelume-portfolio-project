import { Component, type OnInit, signal } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ActivatedRoute, Router, RouterLink } from "@angular/router";
import { MovieService } from "../../../../core/services/movie.service";
import { ListService } from "../../../../core/services/list.service";
import type { TMDbMovieDto } from "../../../../core/models/movie.model";

@Component({
  selector: "app-movie-detail",
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: "./movie-detail.component.html",
  styleUrls: ["./movie-detail.component.scss"],
})
export class MovieDetailComponent implements OnInit {
  movie = signal<TMDbMovieDto | null>(null);
  isLoading = signal(false);
  errorMessage = signal("");
  successMessage = signal("");
  isSaving = signal(false);
  isMovieSaved = signal(false);
  private movieId = 0;

  cast = signal<any[]>([
    {
      name: "Nicolas Cage",
      character: "Grug",
      profile_path: "/assets/avatar-placeholder.png",
    },
    {
      name: "Chris Sanders",
      character: "Belt",
      profile_path: "/assets/avatar-placeholder.png",
    },
    {
      name: "Ryan Reynolds",
      character: "Guy",
      profile_path: "/assets/avatar-placeholder.png",
    },
    {
      name: "Clark Duke",
      character: "Thunk",
      profile_path: "/assets/avatar-placeholder.png",
    },
    {
      name: "Emma Stone",
      character: "Eep",
      profile_path: "/assets/avatar-placeholder.png",
    },
  ]);

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private movieService: MovieService,
    private listService: ListService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      this.movieId = +params["id"];
      if (this.movieId) {
        this.loadMovieDetails();
        this.checkIfMovieIsSaved();
      } else {
        this.router.navigate(["/movies"]);
      }
    });
  }

  loadMovieDetails(): void {
    this.isLoading.set(true);
    this.errorMessage.set("");
    this.movieService.getMovieDetails(this.movieId).subscribe({
      next: (movie) => {
        this.movie.set(movie);
        this.isLoading.set(false);
      },
      error: (error) => {
        this.errorMessage.set("Erro ao carregar detalhes do filme");
        this.isLoading.set(false);
        console.error(error);
      },
    });
  }

  checkIfMovieIsSaved(): void {
    this.listService.getDefaultList().subscribe({
      next: (list) => {
        const saved = list.movies.some(
          (movie) => movie.tmdbId === this.movieId
        );
        this.isMovieSaved.set(saved);
      },
      error: () => this.isMovieSaved.set(false),
    });
  }

  toggleSaveMovie(): void {
    if (!this.movie()) return;

    this.isSaving.set(true);
    this.successMessage.set("");

    const action = this.isMovieSaved()
      ? this.listService.removeMovie(this.movieId)
      : this.listService.addMovie({ tmdbId: this.movieId });

    action.subscribe({
      next: () => {
        this.isSaving.set(false);
        const wasSaved = this.isMovieSaved();
        this.isMovieSaved.set(!wasSaved);
        this.successMessage.set(
          wasSaved ? "Filme removido da sua lista." : "Filme salvo com sucesso!"
        );
        setTimeout(() => this.successMessage.set(""), 3000);
      },
      error: (err) => {
        this.isSaving.set(false);
        this.successMessage.set("Ocorreu um erro. Tente novamente.");
        console.error(err);
        setTimeout(() => this.successMessage.set(""), 3000);
      },
    });
  }

  retryLoad(): void {
    this.loadMovieDetails();
  }

  getImageUrl(path: string | undefined): string {
    if (!path) return "/abstract-movie-poster.png";
    return this.movieService.getImageUrl(path, "w500");
  }

  getBackdropUrl(path: string | undefined): string {
    if (!path) return "";
    return this.movieService.getImageUrl(path, "w1280");
  }

  getYear(dateString: string | undefined): string {
    if (!dateString) return "";
    return new Date(dateString).getFullYear().toString();
  }

  onPosterError(event: any): void {
    event.target.src = "/abstract-movie-poster.png";
  }

  onBackdropError(event: any): void {
    event.target.style.display = "none";
  }

  onCastPhotoError(event: any): void {
    event.target.src = "/assets/avatar-placeholder.png";
  }
}
