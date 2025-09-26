import type { Routes } from "@angular/router"

export const listsRoutes: Routes = [
  {
    path: "",
    loadComponent: () =>
      import("./components/lists-overview/lists-overview.component").then((c) => c.ListsOverviewComponent),
  },
  {
    path: "create",
    loadComponent: () => import("./components/create-list/create-list.component").then((c) => c.CreateListComponent),
  },
  {
    path: ":id",
    loadComponent: () => import("./components/list-detail/list-detail.component").then((c) => c.ListDetailComponent),
  },
]
