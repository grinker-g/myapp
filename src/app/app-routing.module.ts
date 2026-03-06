import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes, CanActivate } from '@angular/router';
import { TaskListComponent } from './shared/components/task-list/task-list.component';
import { HomeComponent } from './features/home/home.component';
import { TaskFormComponent } from './shared/components/task-form/task-form.component';
import { EmployeesComponent } from './features/employee/employees/employees.component';
import { ExplodedComponent } from './features/employee/exploded/exploded.component';
import { LoginComponent } from './features/login/login.component';
import { AuthguardGuard } from './core/guards/authguard.guard';

const routes: Routes = [
  { path: '', component: HomeComponent },
  {path:  'login', component: LoginComponent},
  { path: 'employees', component: EmployeesComponent, canActivate: [AuthguardGuard] },
  { path: 'tasks', component: TaskListComponent },
  { path: 'add', component: TaskFormComponent },
  { path: 'employee/:id', component: ExplodedComponent, canActivate: [AuthguardGuard] },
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
