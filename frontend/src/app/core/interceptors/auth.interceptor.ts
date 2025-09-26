import type { HttpInterceptorFn } from "@angular/common/http"
import { inject } from "@angular/core"
import { AuthService } from "../services/auth.service"
import { catchError, throwError } from "rxjs"
import { Router } from "@angular/router"

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService)
  const router = inject(Router)
  const token = authService.getToken()

  // Skip auth header for public endpoints
  if (req.url.includes("/auth/")) {
    return next(req)
  }

  // Add authorization header for protected endpoints
  const authReq = token
    ? req.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`,
        },
      })
    : req

  return next(authReq).pipe(
    catchError((error) => {
      if (error.status === 401) {
        authService.logout()
        router.navigate(["/auth/login"])
      }
      return throwError(() => error)
    }),
  )
}
