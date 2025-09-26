import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface MovieInList {
  tmdbId: number;
  title?: string;
}

export interface UserList {
  id: number;
  name: string;
  movies: MovieInList[];
}

@Injectable({
  providedIn: 'root',
})
export class UserListService {
  private apiUrl = '/api/lists';

  constructor(private http: HttpClient) {}

  getUserLists(): Observable<UserList[]> {
    return this.http.get<UserList[]>(this.apiUrl);
  }

  createList(name: string): Observable<UserList> {
    return this.http.post<UserList>(this.apiUrl, { name });
  }

  addMovieToList(listId: number, tmdbId: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/${listId}/movies`, { tmdbId });
  }

  removeMovieFromList(listId: number, tmdbId: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${listId}/movies/${tmdbId}`);
  }

  deleteList(listId: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${listId}`);
  }
}
