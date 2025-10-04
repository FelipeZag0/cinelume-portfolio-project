import {
  Component,
  type OnInit,
  type OnDestroy,
  signal,
  inject,
  HostListener,
} from "@angular/core";
import { CommonModule } from "@angular/common";
import { ActivatedRoute, Router, RouterLink, type Params } from "@angular/router";
import { DomSanitizer, type SafeResourceUrl } from "@angular/platform-browser";
import { Subject, takeUntil } from "rxjs";
import { MovieService } from "../../../../core/services/movie.service";
import { ListService } from "../../../../core/services/list.service";
import type { 
  TMDbMovieDto, 
  TMDbVideosResponse, 
  TMDbVideo,
  MovieListResponse 
} from "../../../../core/models/movie.model";

@Component({
  selector: "app-movie-detail",
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: "./movie-detail.component.html",
  styleUrls: ["./movie-detail.component.scss"],
})
export class MovieDetailComponent implements OnInit, OnDestroy {
  movie = signal<TMDbMovieDto | null>(null);
  isLoading = signal(false);
  errorMessage = signal("");
  successMessage = signal("");
  isSaving = signal(false);
  isMovieSaved = signal(false);

  trailerUrl = signal<SafeResourceUrl | null>(null);
  isTrailerModalOpen = signal(false);

  // Novo: controle de scroll para header sticky
  isScrolled = signal(false);

  private movieId = 0;
  private sanitizer = inject(DomSanitizer);
  private successTimeout?: ReturnType<typeof setTimeout>;
  private destroy$ = new Subject<void>();

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private movieService: MovieService,
    private listService: ListService
  ) {}

  // Detecta scroll para efeitos visuais
  @HostListener("window:scroll", ["$event"])
  onWindowScroll(): void {
    this.isScrolled.set(window.scrollY > 50);
  }

  // Fecha modal com tecla ESC
  @HostListener("document:keydown.escape", ["$event"])
  onEscapeKey(event: KeyboardEvent): void {
    if (this.isTrailerModalOpen()) {
      this.closeTrailerModal();
      event.preventDefault();
    }
  }

  ngOnInit(): void {
    this.route.params
      .pipe(takeUntil(this.destroy$))
      .subscribe((params: Params) => {
        this.movieId = +params["id"];
        if (this.movieId) {
          this.loadMovieDetails();
          this.checkIfMovieIsSaved();
          this.loadMovieTrailer();
        } else {
          this.router.navigate(["/movies"]);
        }
      });
  }

  ngOnDestroy(): void {
    // Limpa timeout ao destruir componente
    if (this.successTimeout) {
      clearTimeout(this.successTimeout);
    }
    
    // Cancela todas as subscrições
    this.destroy$.next();
    this.destroy$.complete();
    
    // Restaura scroll do body caso modal esteja aberto
    document.body.style.overflow = "";
  }

  loadMovieDetails(): void {
    this.isLoading.set(true);
    this.errorMessage.set("");
    this.movieService.getMovieDetails(this.movieId).subscribe({
      next: (movie: TMDbMovieDto) => {
        this.movie.set(movie);
        this.isLoading.set(false);
      },
      error: (error: any) => {
        this.errorMessage.set("Erro ao carregar detalhes do filme");
        this.isLoading.set(false);
        console.error(error);
      },
    });
  }

  loadMovieTrailer(): void {
    this.movieService.getMovieVideos(this.movieId).subscribe({
      next: (response: TMDbVideosResponse) => {
        const officialTrailer =
          response.results.find(
            (video: TMDbVideo) =>
              video.site === "YouTube" &&
              video.type === "Trailer" &&
              video.official
          ) ||
          response.results.find(
            (video: TMDbVideo) => video.site === "YouTube" && video.type === "Trailer"
          );

        if (officialTrailer) {
          const url = `https://www.youtube.com/embed/${officialTrailer.key}?rel=0&modestbranding=1`;
          this.trailerUrl.set(
            this.sanitizer.bypassSecurityTrustResourceUrl(url)
          );
        }
      },
      error: (error: any) => {
        console.error("Erro ao carregar trailer do filme", error);
      },
    });
  }

  openTrailerModal(): void {
    if (this.trailerUrl()) {
      this.isTrailerModalOpen.set(true);
      // Previne scroll do body quando modal está aberto
      document.body.style.overflow = "hidden";
      
      // Move foco para o modal após abrir
      setTimeout(() => {
        const modal = document.getElementById('trailer-dialog');
        if (modal) {
          modal.focus();
        }
      }, 100);
    }
  }

  closeTrailerModal(): void {
    this.isTrailerModalOpen.set(false);
    // Restaura scroll do body
    document.body.style.overflow = "";
  }

  checkIfMovieIsSaved(): void {
    this.listService.getDefaultList().subscribe({
      next: (list: MovieListResponse) => {
        const saved = list.movies.some(
          (movie: { tmdbId: number }) => movie.tmdbId === this.movieId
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

    // Limpa timeout anterior se existir
    if (this.successTimeout) {
      clearTimeout(this.successTimeout);
    }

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

        // Feedback tátil em dispositivos móveis
        if ("vibrate" in navigator) {
          navigator.vibrate(50);
        }

        this.successTimeout = setTimeout(
          () => this.successMessage.set(""),
          3000
        );
      },
      error: (err: any) => {
        this.isSaving.set(false);
        this.successMessage.set("Ocorreu um erro. Tente novamente.");
        console.error(err);
        this.successTimeout = setTimeout(
          () => this.successMessage.set(""),
          3000
        );
      },
    });
  }

  retryLoad(): void {
    this.loadMovieDetails();
    this.loadMovieTrailer();
    this.checkIfMovieIsSaved();
  }

  getImageUrl(path: string | undefined, size: string = "w500"): string {
    if (!path) return "/abstract-movie-poster.png";
    return this.movieService.getImageUrl(path, size);
  }

  getBackdropUrl(path: string | undefined): string {
    if (!path) return "";
    return this.movieService.getImageUrl(path, "w1280");
  }

  getYear(dateString: string | undefined): string {
    if (!dateString) return "";
    return new Date(dateString).getFullYear().toString();
  }

  getRuntimeFormatted(minutes: number | undefined): string {
    if (!minutes) return "";
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}min` : `${mins}min`;
  }

  onPosterError(event: any): void {
    event.target.src = "/abstract-movie-poster.png";
  }

  onBackdropError(event: any): void {
    event.target.style.display = "none";
  }

  onCastPhotoError(event: any): void {
    event.target.src = "/abstract-movie-poster.png";
  }
}
