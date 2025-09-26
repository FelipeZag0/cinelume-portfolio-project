import { Component, OnInit } from '@angular/core';
import { MovieSummary } from '../../../shared/models/movie.models';
import { MovieService } from '../../../core/services/movie.service';

@Component({
  selector: 'app-home-page',
  templateUrl: './home-page.html',
  styleUrl: './home-page.scss'
})
export class HomePage implements OnInit {
  popularMovies: MovieSummary[] = [];
  featuredMovies: MovieSummary[] = [];
  isLoading = true;

  constructor(private movieService: MovieService) {}

  ngOnInit(): void {
    this.movieService.getPopularMovies().subscribe(response => {
      this.popularMovies = response.results;
      this.featuredMovies = response.results.slice(0, 5); // Pega os 5 primeiros para o carrossel
      this.isLoading = false;
    });
  }
}