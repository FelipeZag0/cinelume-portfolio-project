import { Component, type OnInit, signal } from "@angular/core"
import { CommonModule } from "@angular/common"
import { FormsModule } from "@angular/forms"
import { ActivatedRoute, Router } from "@angular/router"
import { MovieService } from "../../../../core/services/movie.service"
import type { TMDbMovieDto } from "../../../../core/models/movie.model"
import { MovieCardComponent } from "../movie-card/movie-card.component"
import { debounceTime, distinctUntilChanged, Subject, switchMap } from "rxjs"

@Component({
  selector: "app-movie-search",
  standalone: true,
  imports: [CommonModule, FormsModule, MovieCardComponent],
  templateUrl: "./movie-search.component.html",
  styleUrls: ["./movie-search.component.scss"]
})
export class MovieSearchComponent implements OnInit {
  movies = signal<TMDbMovieDto[]>([])
  isLoading = signal(false)
  errorMessage = signal("")
  searchQuery = ""
  currentPage = signal(1)
  totalPages = signal(1)
  totalResults = signal(0)

  private searchSubject = new Subject<string>()

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private movieService: MovieService,
  ) {
    this.setupSearchDebouncing()
  }

  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      if (params["q"]) {
        this.searchQuery = params["q"]
        this.performSearch(this.searchQuery, 1)
      }
    })
  }

  private setupSearchDebouncing(): void {
    this.searchSubject
      .pipe(
        debounceTime(300),
        distinctUntilChanged(),
        switchMap((query) => {
          if (query.trim()) {
            this.isLoading.set(true)
            return this.movieService.searchMovies(query, 1)
          } else {
            this.movies.set([])
            return []
          }
        }),
      )
      .subscribe({
        next: (results: any) => {
          if (results && results.results) {
            this.movies.set(results.results)
            this.currentPage.set(results.page)
            this.totalPages.set(results.total_pages)
            this.totalResults.set(results.total_results)
          }
          this.isLoading.set(false)
          this.errorMessage.set("")
        },
        error: (error) => {
          this.isLoading.set(false)
          this.handleError(error)
        },
      })
  }

  onSearchInput(event: any): void {
    const query = event.target.value
    this.searchQuery = query

    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { q: query || null },
      queryParamsHandling: "merge",
    })

    this.searchSubject.next(query)
  }

  performSearch(query: string, page: number): void {
    this.isLoading.set(true)
    this.errorMessage.set("")

    this.movieService.searchMovies(query, page).subscribe({
      next: (results) => {
        this.movies.set(results.results)
        this.currentPage.set(results.page)
        this.totalPages.set(results.total_pages)
        this.totalResults.set(results.total_results)
        this.isLoading.set(false)
      },
      error: (error) => {
        this.isLoading.set(false)
        this.handleError(error)
      },
    })
  }

  nextPage(): void {
    if (this.currentPage() < this.totalPages()) {
      this.performSearch(this.searchQuery, this.currentPage() + 1)
    }
  }

  previousPage(): void {
    if (this.currentPage() > 1) {
      this.performSearch(this.searchQuery, this.currentPage() - 1)
    }
  }

  retrySearch(): void {
    if (this.searchQuery) {
      this.performSearch(this.searchQuery, this.currentPage())
    }
  }

  private handleError(error: any): void {
    if (error.status === 0) {
      this.errorMessage.set("Erro de conexão. Verifique sua internet.")
    } else if (error.status === 401) {
      this.errorMessage.set("Sessão expirada. Faça login novamente.")
    } else if (error.status >= 500) {
      this.errorMessage.set("Erro interno do servidor. Tente novamente.")
    } else {
      this.errorMessage.set("Erro ao buscar filmes. Tente novamente.")
    }
  }
}
