import type { Routes } from "@angular/router";

export const listsRoutes: Routes = [
  {
    path: "",
    loadComponent: () =>
      import("./components/list-detail/list-detail.component").then(
        (c) => c.ListDetailComponent
      ),
  },
];
