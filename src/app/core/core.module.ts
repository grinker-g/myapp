import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  MatButtonModule,
  MatCardModule, MatError, MatInputModule,
  MatListModule,
  MatOptionModule,
  MatSelectModule,
  MatTabsModule,
  MatToolbarModule
} from '@angular/material';
import {ReactiveFormsModule} from '@angular/forms';
import {TaskComponent} from '../shared/components/task/task.component';
import {TaskListComponent} from '../shared/components/task-list/task-list.component';
import {SidebarComponent} from '../shared/components/sidebar/sidebar.component';
import {TaskFormComponent} from '../shared/components/task-form/task-form.component';
import {RouterModule} from '@angular/router';
import { HomeComponent } from '../features/home/home.component';
import { UiModule } from '../shared/components/ui/ui.module';
import { LoginComponent } from '../features/login/login.component';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { ErrorInterceptor } from './interceptors/error.interceptor';

@NgModule({
  declarations: [LoginComponent, TaskComponent, TaskListComponent, TaskFormComponent, SidebarComponent, HomeComponent],
  imports: [
    CommonModule,
    UiModule,
    MatTabsModule,
    MatToolbarModule,
    MatCardModule,
    MatButtonModule,
    MatListModule,
    MatSelectModule,
    MatOptionModule,
    ReactiveFormsModule,
    RouterModule,
    MatInputModule

  ],
  providers: [{provide: HTTP_INTERCEPTORS, useClass: ErrorInterceptor, multi: true}],
  exports: [LoginComponent,TaskComponent, TaskListComponent, SidebarComponent, TaskFormComponent]
})
export class CoreModule { }
