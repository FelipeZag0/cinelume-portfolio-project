import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MovieFeedComponent } from './movie-feed/movie-feed.component';
import { MovieDetailComponent } from './movie-detail/movie-detail.component';

const routes: Routes = [
  {
    path: '',
    component: MovieFeedComponent,
  },
  {
    path: ':id',
    component: MovieDetailComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MoviesRoutingModule {}
