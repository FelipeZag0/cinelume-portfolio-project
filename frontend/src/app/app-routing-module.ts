import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'auth',
    loadChildren: () => import('./features/auth/auth.module').then((m) => m.AuthModule),
  },
  {
    path: 'movies',
    loadChildren: () => import('./features/movies/movies.module').then((m) => m.MoviesModule),
  },
  {
    path: 'lists',
    loadChildren: () => import('./features/user-lists/user-lists.module').then((m) => m.UserListsModule),
  },
  {
    path: '',
    redirectTo: 'movies',
    pathMatch: 'full',
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
