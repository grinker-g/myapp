import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmployeesStore } from './employees/employees.store';

@NgModule({
  declarations: [],
  imports: [
    CommonModule
  ],
  providers: [EmployeesStore],
  exports: []
})
export class StoreModule { }
