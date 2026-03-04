import { Component, Input, OnInit } from '@angular/core';
import { Employee } from 'src/app/shared/models/employee';

@Component({
  selector: 'app-employee-item',
  templateUrl: './employee-item.component.html',
  styleUrls: ['./employee-item.component.css']
})
export class EmployeeItemComponent {
  constructor() { }
  @Input()
   employee !: Employee;
}
