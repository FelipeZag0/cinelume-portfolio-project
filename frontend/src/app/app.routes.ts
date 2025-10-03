import type { Routes } from "@angular/router";
import { AuthGuard } from "./core/guards/auth.guard";

export const routes: Routes = [
  {
    path: "",
    redirectTo: "/movies",
    pathMatch: "full",
  },
  {
    path: "auth",
    loadChildren: () =>
      import("./features/auth/auth.routes").then((m) => m.authRoutes),
  },
  {
    path: "movies",
    loadChildren: () =>
      import("./features/movies/movies.routes").then((m) => m.moviesRoutes),
    canActivate: [AuthGuard],
  },
  {
    path: "lists",
    loadChildren: () =>
      import("./features/lists/lists.routes").then((m) => m.listsRoutes),
    canActivate: [AuthGuard],
  },
  {
    path: "sobre",
    loadComponent: () =>
      import("./features/about/about.component").then((c) => c.AboutComponent),
  },
  {
    path: "**",
    redirectTo: "/movies",
  },
];
