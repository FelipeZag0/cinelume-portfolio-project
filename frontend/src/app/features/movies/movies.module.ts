import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { MoviesRoutingModule } from './movies-routing-module';
import { MovieFeedComponent } from './movie-feed/movie-feed.component';
import { SharedModule } from '../../shared/shared.module';

@NgModule({
  declarations: [
    MovieFeedComponent
  ],
  imports: [
    CommonModule,
    MoviesRoutingModule,
    ReactiveFormsModule,
    SharedModule
  ]
})
export class MoviesModule { }