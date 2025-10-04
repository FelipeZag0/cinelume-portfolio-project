import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { type Observable, catchError, throwError } from "rxjs";
import type {
  TMDbMovieDto,
  TMDbResponseDto,
  TMDbVideosResponse,
} from "../models/movie.model";
import { environment } from "../../../environments/environment";

@Injectable({
  providedIn: "root",
})
export class MovieService {
  private readonly API_URL = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getPopularMovies(page = 1): Observable<TMDbResponseDto> {
    const params = new HttpParams().set("page", page.toString());

    return this.http
      .get<TMDbResponseDto>(`${this.API_URL}/movies/popular`, { params })
      .pipe(
        catchError((error) => {
          console.error("Error fetching popular movies:", error);
          return throwError(() => error);
        })
      );
  }

  searchMovies(query: string, page = 1): Observable<TMDbResponseDto> {
    const params = new HttpParams()
      .set("query", query)
      .set("page", page.toString());

    return this.http
      .get<TMDbResponseDto>(`${this.API_URL}/movies/search`, { params })
      .pipe(
        catchError((error) => {
          console.error("Error searching movies:", error);
          return throwError(() => error);
        })
      );
  }

  getMovieDetails(tmdbId: number): Observable<TMDbMovieDto> {
    return this.http.get<TMDbMovieDto>(`${this.API_URL}/movies/${tmdbId}`).pipe(
      catchError((error) => {
        console.error("Error fetching movie details:", error);
        return throwError(() => error);
      })
    );
  }

  getMovieVideos(tmdbId: number): Observable<TMDbVideosResponse> {
    return this.http
      .get<TMDbVideosResponse>(`${this.API_URL}/movies/${tmdbId}/videos`)
      .pipe(
        catchError((error) => {
          console.error("Error fetching movie videos:", error);
          return throwError(() => error);
        })
      );
  }

  getImageUrl(path: string, size = "w500"): string {
    if (!path) return "/abstract-movie-poster.png";
    return `https://image.tmdb.org/t/p/${size}${path}`;
  }

  getBackdropUrl(path: string, size = "w1280"): string {
    if (!path) return "/movie-backdrop.png";
    return `https://image.tmdb.org/t/p/${size}${path}`;
  }
}
