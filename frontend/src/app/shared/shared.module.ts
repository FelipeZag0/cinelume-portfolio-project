import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MovieCardComponent } from './components/movie-card/movie-card.component';
import { MovieCarousel } from './components/movie-carousel/movie-carousel';
import { SkeletonLoader } from './components/skeleton-loader/skeleton-loader';
import { Toast } from './components/toast/toast';
import { RouterModule } from '@angular/router';

@NgModule({
  declarations: [
    MovieCardComponent,
    MovieCarousel,
    SkeletonLoader,
    Toast
  ],
  imports: [
    CommonModule,
    RouterModule
  ],
  exports: [
    MovieCardComponent,
    SkeletonLoader
  ]
})
export class SharedModule { }