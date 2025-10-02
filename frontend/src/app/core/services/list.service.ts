import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { type Observable, catchError, throwError } from "rxjs";
import {
  MovieListResponse,
  AddMovieToListRequest,
} from "../models/movie.model";
import { environment } from "../../../environments/environment";

@Injectable({
  providedIn: "root",
})
export class ListService {
  private readonly API_URL = `${environment.apiUrl}/saved-movies`;

  constructor(private http: HttpClient) {}

  getDefaultList(): Observable<MovieListResponse> {
    return this.http.get<MovieListResponse>(this.API_URL).pipe(
      catchError((error) => {
        console.error("Error fetching default list:", error);
        return throwError(() => error);
      })
    );
  }

  addMovie(movieData: AddMovieToListRequest): Observable<any> {
    return this.http.post(this.API_URL, movieData).pipe(
      catchError((error) => {
        console.error("Error adding movie to list:", error);
        return throwError(() => error);
      })
    );
  }

  removeMovie(tmdbId: number): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/${tmdbId}`).pipe(
      catchError((error) => {
        console.error("Error removing movie from list:", error);
        return throwError(() => error);
      })
    );
  }
}
