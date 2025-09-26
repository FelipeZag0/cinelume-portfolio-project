import { Component, type OnInit, signal } from "@angular/core"
import { CommonModule } from "@angular/common"
import { ActivatedRoute, Router, RouterLink } from "@angular/router"
import { ListService } from "../../../../core/services/list.service"
import { MovieService } from "../../../../core/services/movie.service"
import type { MovieListResponse, TMDbMovieDto } from "../../../../core/models/movie.model"
import { forkJoin, of } from "rxjs"
import { catchError, switchMap } from "rxjs/operators"

@Component({
  selector: "app-list-detail",
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: "./list-detail.component.html",
  styleUrls: ["./list-detail.component.scss"]
})
export class ListDetailComponent implements OnInit {
  list = signal<MovieListResponse | null>(null)
  movieDetails = signal<TMDbMovieDto[]>([])
  isLoading = signal(false)
  errorMessage = signal("")
  private listId = 0

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private listService: ListService,
    private movieService: MovieService,
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      this.listId = +params["id"]
      if (this.listId) {
        this.loadListDetails()
      } else {
        this.router.navigate(["/lists"])
      }
    })
  }

  loadListDetails(): void {
    this.isLoading.set(true)
    this.errorMessage.set("")

    this.listService
      .getUserLists()
      .pipe(
        switchMap((lists) => {
          const currentList = lists.find((list) => list.id === this.listId)
          if (!currentList) {
            throw new Error("Lista não encontrada")
          }

          this.list.set(currentList)

          if (currentList.movies.length > 0) {
            const movieRequests = currentList.movies.map((movie) =>
              this.movieService.getMovieDetails(movie.tmdbId).pipe(
                catchError((error) => {
                  console.error(`Error loading movie ${movie.tmdbId}:`, error)
                  return of(null)
                }),
              ),
            )

            return forkJoin(movieRequests)
          } else {
            return of([])
          }
        }),
      )
      .subscribe({
        next: (movies) => {
          const validMovies = movies.filter((movie) => movie !== null) as TMDbMovieDto[]
          this.movieDetails.set(validMovies)
          this.isLoading.set(false)
        },
        error: (error) => {
          this.isLoading.set(false)
          this.handleError(error)
        },
      })
  }

  removeMovie(tmdbId: number, movieTitle: string): void {
    if (confirm(`Remover "${movieTitle}" desta lista?`)) {
      this.listService.removeMovieFromList(this.listId, tmdbId).subscribe({
        next: () => {
          const currentMovies = this.movieDetails()
          this.movieDetails.set(currentMovies.filter((movie) => movie.id !== tmdbId))

          const currentList = this.list()
          if (currentList) {
            const updatedList = {
              ...currentList,
              movies: currentList.movies.filter((movie) => movie.tmdbId !== tmdbId),
            }
            this.list.set(updatedList)
          }
        },
        error: (error) => {
          this.handleError(error)
        },
      })
    }
  }

  deleteList(): void {
    const listName = this.list()?.name || "esta lista"
    if (confirm(`Tem certeza que deseja excluir "${listName}"? Esta ação não pode ser desfeita.`)) {
      this.listService.deleteList(this.listId).subscribe({
        next: () => {
          this.router.navigate(["/lists"])
        },
        error: (error) => {
          this.handleError(error)
        },
      })
    }
  }

  getImageUrl(path: string): string {
    return this.movieService.getImageUrl(path)
  }

  getYear(dateString: string): string {
    if (!dateString) return ""
    return new Date(dateString).getFullYear().toString()
  }

  onImageError(event: any): void {
    event.target.src = "/placeholder.svg?key=movie-poster"
  }

  private handleError(error: any): void {
    if (error.message === "Lista não encontrada") {
      this.errorMessage.set("Lista não encontrada.")
    } else if (error.status === 404) {
      this.errorMessage.set("Lista não encontrada.")
    } else if (error.status === 0) {
      this.errorMessage.set("Erro de conexão. Verifique sua internet.")
    } else if (error.status === 401) {
      this.errorMessage.set("Sessão expirada. Faça login novamente.")
    } else if (error.status >= 500) {
      this.errorMessage.set("Erro interno do servidor. Tente novamente.")
    } else {
      this.errorMessage.set("Erro ao carregar lista. Tente novamente.")
    }
  }
}
