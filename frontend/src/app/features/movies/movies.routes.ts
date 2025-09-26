import type { Routes } from "@angular/router"

export const moviesRoutes: Routes = [
  {
    path: "",
    loadComponent: () => import("./components/movie-list/movie-list.component").then((c) => c.MovieListComponent),
  },
  {
    path: "search",
    loadComponent: () => import("./components/movie-search/movie-search.component").then((c) => c.MovieSearchComponent),
  },
  {
    path: ":id",
    loadComponent: () => import("./components/movie-detail/movie-detail.component").then((c) => c.MovieDetailComponent),
  },
]
