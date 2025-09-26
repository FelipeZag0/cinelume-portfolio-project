import { Injectable } from "@angular/core"
import { HttpClient } from "@angular/common/http"
import { type Observable, catchError, throwError } from "rxjs"
import { MovieListResponse, CreateListRequest, AddMovieToListRequest } from "../models/movie.model"
import { environment } from "../../../environments/environment"

@Injectable({
  providedIn: "root",
})
export class ListService {
  private readonly API_URL = environment.apiUrl

  constructor(private http: HttpClient) {}

  getUserLists(): Observable<MovieListResponse[]> {
    return this.http.get<MovieListResponse[]>(`${this.API_URL}/lists`).pipe(
      catchError((error) => {
        console.error("Error fetching user lists:", error)
        return throwError(() => error)
      }),
    )
  }

  createList(listData: CreateListRequest): Observable<MovieListResponse> {
    return this.http.post<MovieListResponse>(`${this.API_URL}/lists`, listData).pipe(
      catchError((error) => {
        console.error("Error creating list:", error)
        return throwError(() => error)
      }),
    )
  }

  deleteList(listId: number): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/lists/${listId}`).pipe(
      catchError((error) => {
        console.error("Error deleting list:", error)
        return throwError(() => error)
      }),
    )
  }

  addMovieToList(listId: number, movieData: AddMovieToListRequest): Observable<any> {
    return this.http.post(`${this.API_URL}/lists/${listId}/movies`, movieData).pipe(
      catchError((error) => {
        console.error("Error adding movie to list:", error)
        return throwError(() => error)
      }),
    )
  }

  removeMovieFromList(listId: number, tmdbId: number): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/lists/${listId}/movies/${tmdbId}`).pipe(
      catchError((error) => {
        console.error("Error removing movie from list:", error)
        return throwError(() => error)
      }),
    )
  }
}
