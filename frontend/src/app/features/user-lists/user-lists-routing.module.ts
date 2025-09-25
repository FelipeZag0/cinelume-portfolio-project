import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MyListsComponent } from './my-lists/my-lists.component';
import { ListDetailComponent } from './list-detail/list-detail.component';

const routes: Routes = [
  { path: '', component: MyListsComponent },
  { path: ':id', component: ListDetailComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UserListsRoutingModule { }