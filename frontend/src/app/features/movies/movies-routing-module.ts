import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MovieFeedComponent } from './movie-feed/movie-feed.component';

const routes: Routes = [
  { path: '', component: MovieFeedComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MoviesRoutingModule { }
