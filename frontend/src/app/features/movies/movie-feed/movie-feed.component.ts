import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MovieService } from '../../../core/services/movie.service';
import { MovieSummary, PagedMovieResponse } from '../../../shared/models/movie.models';

@Component({
  selector: 'app-movie-feed',
  templateUrl: './movie-feed.component.html',
  standalone: false
})
export class MovieFeedComponent implements OnInit {
  popularMovies: MovieSummary[] = []; // Adiciona o tipo correto
  searchForm!: FormGroup;

  constructor(
    private movieService: MovieService,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.searchForm = this.fb.group({
      query: ['']
    });
    this.loadPopularMovies();
  }

  loadPopularMovies(): void {
    this.movieService.getPopularMovies().subscribe((data: PagedMovieResponse) => {
      this.popularMovies = data.results;
    });
  }

  onSearch(): void {
    const query = this.searchForm.value.query;
    if (query) {
      this.movieService.searchMovies(query).subscribe((data: PagedMovieResponse) => {
        this.popularMovies = data.results;
      });
    } else {
      this.loadPopularMovies();
    }
  }
}