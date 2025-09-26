import { Injectable, signal } from "@angular/core"
import { HttpClient } from "@angular/common/http"
import { Router } from "@angular/router"
import { type Observable, BehaviorSubject, tap, catchError, throwError } from "rxjs"
import type { LoginRequest, RegisterRequest, AuthResponse, User } from "../models/auth.model"
import { environment } from "../../../environments/environment"

@Injectable({
  providedIn: "root",
})
export class AuthService {
  private readonly API_URL = environment.apiUrl
  private tokenSubject = new BehaviorSubject<string | null>(null)
  private userSubject = new BehaviorSubject<User | null>(null)

  public isAuthenticatedSignal = signal(false)
  public currentUser = signal<User | null>(null)

  public token$ = this.tokenSubject.asObservable()
  public user$ = this.userSubject.asObservable()

  constructor(
    private http: HttpClient,
    private router: Router,
  ) {
    this.initializeAuth()
  }

  private initializeAuth(): void {
    const token = sessionStorage.getItem("accessToken")
    const userData = sessionStorage.getItem("userData")

    if (token && userData) {
      try {
        const user = JSON.parse(userData)
        this.setAuthData(token, user)
      } catch (error) {
        this.clearAuthData()
      }
    }
  }

  login(credentials: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.API_URL}/auth/login`, credentials).pipe(
      tap((response) => {
        const user: User = { username: credentials.username }
        this.setAuthData(response.accessToken, user)
      }),
      catchError((error) => {
        console.error("Login error:", error)
        return throwError(() => error)
      }),
    )
  }

  register(userData: RegisterRequest): Observable<any> {
    return this.http.post(`${this.API_URL}/auth/register`, userData, { responseType: 'text' }).pipe(
      catchError((error) => {
        console.error("Registration error:", error)
        return throwError(() => error)
      }),
    )
  }

  logout(): void {
    this.clearAuthData()
    this.router.navigate(["/auth/login"])
  }

  getToken(): string | null {
    return this.tokenSubject.value
  }

  isAuthenticated(): boolean {
    return this.isAuthenticatedSignal()
  }

  private setAuthData(token: string, user: User): void {
    sessionStorage.setItem("accessToken", token)
    sessionStorage.setItem("userData", JSON.stringify(user))

    this.tokenSubject.next(token)
    this.userSubject.next(user)
    this.isAuthenticatedSignal.set(true)
    this.currentUser.set(user)
  }

  private clearAuthData(): void {
    sessionStorage.removeItem("accessToken")
    sessionStorage.removeItem("userData")

    this.tokenSubject.next(null)
    this.userSubject.next(null)
    this.isAuthenticatedSignal.set(false)
    this.currentUser.set(null)
  }
}