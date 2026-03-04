import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SmallCardComponent } from '../../shared/components/small-card/small-card.component';
import { UiModule } from '../../shared/components/ui/ui.module';
import { EmployeesComponent } from './employees/employees.component';
import { ExplodedComponent } from './exploded/exploded.component';
import { EmployeeItemComponent } from '../../shared/components/employee-item/employee-item.component';
import { EmployeeFacade } from '../facade/employeeFacade';
import { EmployeeService } from 'src/app/core/services/employee/employe-service.service';

@NgModule({
  declarations: [
    EmployeeItemComponent,
    EmployeesComponent,
    ExplodedComponent
  ],
  imports: [
    UiModule,
    CommonModule,
    
  ],
  providers: [EmployeeFacade, EmployeeService]
,  exports: [
  EmployeesComponent,
  EmployeeItemComponent,
  ExplodedComponent
  ]
})
export class EmployeeModule { }
