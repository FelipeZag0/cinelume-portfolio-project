import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { MoviesRoutingModule } from './movies-routing-module';

import { SharedModule } from '../../shared/shared.module';

import { MovieFeedComponent } from './movie-feed/movie-feed.component';
import { MovieDetailComponent } from './movie-detail/movie-detail.component';

@NgModule({
  declarations: [MovieFeedComponent, MovieDetailComponent],
  imports: [CommonModule, ReactiveFormsModule, RouterModule, MoviesRoutingModule, SharedModule],
})
export class MoviesModule {}
