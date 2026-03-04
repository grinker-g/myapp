import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';

import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';
import { RouterModule } from '@angular/router';
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MainLayoutComponent } from './shared/components/main-layout/main-layout.component';
import { CoreModule } from './core/core.module';
import { MatCardModule, MatToolbarModule } from '@angular/material';
import { HomeComponent } from './features/home/home.component';
import { HttpClientModule } from '@angular/common/http';
import { TaskService } from './core/services/taskService';
import { ToastrModule } from 'ngx-toastr';
import { EmployeesComponent } from './features/employee/employees/employees.component';
import { EmployeeService } from './core/services/employee/employe-service.service';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { SmallCardComponent } from './shared/components/small-card/small-card.component';
import { ButtonComponent } from './shared/components/button/button.component';
import { ExtendedCardComponent } from './shared/components/extended-card/extended-card.component';
import { ExplodedComponent } from './features/employee/exploded/exploded.component';
import { LoginFormComponent } from './shared/components/login-form/login-form.component';
import { UiModule } from './shared/components/ui/ui.module';
import { LoginComponent } from './features/login/login.component';
import { EmployeeFacade } from './features/facade/employeeFacade';
import { StoreModule } from './store/store.module';



@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    MainLayoutComponent,
    EmployeesComponent,
    ExplodedComponent,

  ],
  imports: [
    ReactiveFormsModule,
    BrowserModule,
    AppRoutingModule,
    RouterModule,
    BrowserAnimationsModule,
    MatToolbarModule,
    CoreModule,
    UiModule,
    CommonModule,
    HttpClientModule,
    MatCardModule,
    StoreModule,
    ToastrModule.forRoot()
  ],
  providers: [TaskService, EmployeeFacade],
  bootstrap: [AppComponent]
})
export class AppModule { }
