import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { MovieService } from '../../../core/services/movie.service';
import { MovieDetails } from '../../../shared/models/movie.models';
import { UserListService } from '../../../core/services/user-list.service';

@Component({
  selector: 'app-movie-detail',
  standalone: false,
  templateUrl: './movie-detail.component.html',
  styleUrls: ['./movie-detail.component.css'],
})
export class MovieDetailComponent implements OnInit {
  movieDetails$!: Observable<MovieDetails>;
  currentMovieId!: number;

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

  addToList(): void {
    this.userListService.getUserLists().subscribe(lists => {
      if (lists.length === 0) {
        alert('Você não tem nenhuma lista. Crie uma primeiro na seção "Minhas Listas".');
        return;
      }

      const listNames = lists.map(list => list.name).join('\n');
      const listIdStr = prompt(`Digite o ID da lista para adicionar o filme:\n${listNames}`);

      if (listIdStr) {
        const listId = parseInt(listIdStr, 10);
        this.userListService.addMovieToList(listId, this.currentMovieId).subscribe({
          next: () => alert('Filme adicionado com sucesso!'),
          error: (err) => alert('Erro ao adicionar o filme: ' + err.message)
        });
      }
    });
  }
}