import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { TaskListComponent } from './shared/components/task-list/task-list.component';
import { HomeComponent } from './features/home/home.component';
import { TaskFormComponent } from './shared/components/task-form/task-form.component';
import { EmployeesComponent } from './features/employee/employees/employees.component';
import { ExplodedComponent } from './features/employee/exploded/exploded.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'employees', component: EmployeesComponent },
  { path: 'tasks', component: TaskListComponent },
  { path: 'add', component: TaskFormComponent },
  { path: 'employee/:id', component: ExplodedComponent },
  { path: '**', redirectTo: '' }
];

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    RouterModule.forRoot(routes)
  ]
})
export class AppRoutingModule {

}
