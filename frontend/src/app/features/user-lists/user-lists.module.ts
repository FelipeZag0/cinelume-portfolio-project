import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { UserListsRoutingModule } from './user-lists-routing.module';
import { MyListsComponent } from './my-lists/my-lists.component';
import { ListDetailComponent } from './list-detail/list-detail.component';
import { SharedModule } from '../../shared/shared.module';
import { FormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    MyListsComponent,
    ListDetailComponent
  ],
  imports: [
    CommonModule,
    RouterModule,
    UserListsRoutingModule,
    SharedModule,
    FormsModule
  ]
})
export class UserListsModule { }