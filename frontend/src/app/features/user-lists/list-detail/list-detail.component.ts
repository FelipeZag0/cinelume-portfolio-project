import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { UserList, UserListService } from '../../../core/services/user-list.service';
import { MovieService } from '../../../core/services/movie.service';
import { MovieSummary } from '../../../shared/models/movie.models';
import { forkJoin, map, switchMap } from 'rxjs';

@Component({
  selector: 'app-list-detail',
  standalone: false,
  templateUrl: './list-detail.component.html',
  styleUrls: ['./list-detail.component.scss']
})
export class ListDetailComponent implements OnInit {
  listId!: number;
  listDetails: UserList | null = null;
  moviesInList: MovieSummary[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private userListService: UserListService,
    private movieService: MovieService
  ) {}

  ngOnInit(): void {
    this.listId = Number(this.route.snapshot.paramMap.get('id'));
    this.loadListDetails();
  }

  loadListDetails(): void {
    this.userListService.getUserLists().pipe(
      map(lists => lists.find(list => list.id === this.listId) || null),
      switchMap(list => {
        this.listDetails = list;
        if (!list || list.movies.length === 0) {
          this.moviesInList = [];
          return [];
        }

        const movieDetailObservables = list.movies.map(movie =>
          this.movieService.getMovieDetails(movie.tmdbId)
        );

        return forkJoin(movieDetailObservables);
      })
    ).subscribe(movieDetails => {
      this.moviesInList = movieDetails;
    });
  }

  deleteList(): void {
    if (confirm(`Tem certeza que deseja excluir a lista "${this.listDetails?.name}"?`)) {
      this.userListService.deleteList(this.listId).subscribe(() => {
        this.router.navigate(['/lists']);
      });
    }
  }

  removeMovie(tmdbId: number): void {
    if (confirm(`Remover este filme da lista?`)) {
      this.userListService.removeMovieFromList(this.listId, tmdbId).subscribe(() => {
        this.loadListDetails();
      });
    }
  }
}