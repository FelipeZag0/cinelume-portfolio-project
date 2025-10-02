import { Component, type OnInit, signal } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ActivatedRoute, Router, RouterLink } from "@angular/router";
import { MovieService } from "../../../../core/services/movie.service";
import { ListService } from "../../../../core/services/list.service";
import type {
  TMDbMovieDto,
  MovieListResponse,
} from "../../../../core/models/movie.model";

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
  userLists = signal<MovieListResponse[]>([]);
  showListDropdown = signal(false);
  isAddingToList = signal(false);
  successMessage = signal("");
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
        this.loadUserLists();
      } else {
        this.router.navigate(["/movies"]);
      }
    });

    document.addEventListener("click", (event) => {
      const target = event.target as HTMLElement;
      if (
        !target.closest(".add-to-list-container") &&
        !target.closest(".icon-btn")
      ) {
        this.showListDropdown.set(false);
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

  loadUserLists(): void {
    this.listService.getUserLists().subscribe({
      next: (lists) => {
        this.userLists.set(lists);
      },
      error: (error) => {
        console.error("Error loading user lists:", error);
      },
    });
  }

  toggleListDropdown(): void {
    this.showListDropdown.set(!this.showListDropdown());
    this.successMessage.set("");
  }

  addToList(listId: number, listName: string): void {
    if (!this.movie()) return;

    this.isAddingToList.set(true);
    this.showListDropdown.set(false);

    this.listService
      .addMovieToList(listId, { tmdbId: this.movie()!.id })
      .subscribe({
        next: () => {
          this.isAddingToList.set(false);
          this.successMessage.set(
            `Filme adicionado à lista "${listName}" com sucesso!`
          );
          this.loadUserLists();
          setTimeout(() => this.successMessage.set(""), 3000);
        },
        error: (error) => {
          this.isAddingToList.set(false);
          if (error.status === 409) {
            this.successMessage.set(`Filme já está na lista "${listName}"`);
          } else {
            this.successMessage.set(
              "Erro ao adicionar filme à lista. Tente novamente."
            );
          }
          setTimeout(() => this.successMessage.set(""), 3000);
        },
      });
  }

  isMovieInList(list: MovieListResponse): boolean {
    if (!this.movie()) return false;
    return list.movies.some((movie) => movie.tmdbId === this.movie()!.id);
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
