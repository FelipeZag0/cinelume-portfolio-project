import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
// Importe os modelos corretos, incluindo MovieDetails
import { PagedMovieResponse, MovieDetails } from '../../shared/models/movie.models';

@Injectable({
  providedIn: 'root'
})
export class MovieService {
  private apiUrl = '/api/movies';

  constructor(private http: HttpClient) { }

  getPopularMovies(): Observable<PagedMovieResponse> {
    return this.http.get<PagedMovieResponse>(`${this.apiUrl}/popular`);
  }

  searchMovies(query: string): Observable<PagedMovieResponse> {
    return this.http.get<PagedMovieResponse>(`${this.apiUrl}/search`, { params: { query } });
  }

  getMovieDetails(tmdbId: number): Observable<MovieDetails> {
    return this.http.get<MovieDetails>(`${this.apiUrl}/${tmdbId}`);
  }
}