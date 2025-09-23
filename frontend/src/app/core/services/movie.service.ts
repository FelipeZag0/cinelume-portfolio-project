import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { PagedMovieResponse } from '../../shared/models/movie.models';

@Injectable({
  providedIn: 'root'
})
export class MovieService {
  private apiUrl = 'http://localhost:8080/api/movies';

  constructor(private http: HttpClient) { }

  getPopularMovies(): Observable<PagedMovieResponse> {
    return this.http.get<PagedMovieResponse>(`${this.apiUrl}/popular`);
  }

  searchMovies(query: string): Observable<PagedMovieResponse> {
    return this.http.get<PagedMovieResponse>(`${this.apiUrl}/search`, { params: { query } });
  }
}