import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { MovieService } from '../../../core/services/movie.service';
import { MovieDetails } from '../../../shared/models/movie.models';
import { UserList, UserListService } from '../../../core/services/user-list.service';

@Component({
  selector: 'app-movie-detail',
  standalone: false,
  templateUrl: './movie-detail.component.html',
  styleUrls: ['./movie-detail.component.scss'],
})
export class MovieDetailComponent implements OnInit {
  movieDetails$!: Observable<MovieDetails>;
  currentMovieId!: number;

  isModalOpen = false;
  userLists: UserList[] = [];

  constructor(
    private route: ActivatedRoute, 
    private movieService: MovieService,
    private userListService: UserListService
  ) {}

ngOnInit(): void {
    const movieId = Number(this.route.snapshot.paramMap.get('id'));
    if (movieId) {
      this.currentMovieId = movieId;
      this.movieDetails$ = this.movieService.getMovieDetails(movieId);
    }
  }

  openAddToListModal(): void {
    this.userListService.getUserLists().subscribe(lists => {
      this.userLists = lists;
      this.isModalOpen = true;
    });
  }

  closeModal(): void {
    this.isModalOpen = false;
  }

  selectList(listId: number): void {
    this.userListService.addMovieToList(listId, this.currentMovieId).subscribe({
      next: () => {
        alert('Filme adicionado com sucesso!');
        this.closeModal();
      },
      error: (err) => alert('Erro ao adicionar o filme: ' + err.message)
    });
  }
}