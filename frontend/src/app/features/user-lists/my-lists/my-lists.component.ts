import { Component, OnInit } from '@angular/core';
import { UserList, UserListService } from '../../../core/services/user-list.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-my-lists',
  standalone: false,
  templateUrl: './my-lists.component.html',
  styleUrls: ['./my-lists.component.css']
})
export class MyListsComponent implements OnInit {
  userLists$!: Observable<UserList[]>;
  
  constructor(private userListService: UserListService) {}

  ngOnInit(): void {
    this.loadLists();
  }

  loadLists(): void {
    this.userLists$ = this.userListService.getUserLists();
  }

  createList(): void {
    const listName = prompt('Nome da nova lista:');
    if (listName) {
      this.userListService.createList(listName).subscribe(() => {
        this.loadLists();
      });
    }
  }
}