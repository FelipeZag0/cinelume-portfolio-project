import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { UserList, UserListService } from '../../../core/services/user-list.service';
import { Observable, switchMap } from 'rxjs';

@Component({
  selector: 'app-list-detail',
  standalone: false,
  templateUrl: './list-detail.component.html',
  styleUrls: ['./list-detail.component.css']
})
export class ListDetailComponent implements OnInit {
  
  listId!: number;
  listDetails: UserList | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private userListService: UserListService
  ) {}

  ngOnInit(): void {
    this.listId = Number(this.route.snapshot.paramMap.get('id'));
    this.loadListDetails();
  }

  loadListDetails(): void {
     this.userListService.getUserLists().subscribe(lists => {
       this.listDetails = lists.find(list => list.id === this.listId) || null;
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