import { Component, OnDestroy, OnInit } from '@angular/core';
import { Laval } from 'src/app/shared/models/component-model/laval';
import { Employee } from 'src/app/shared/models/employee';
import { EmployeeService } from '../../../core/services/employee/employe-service.service';
import { ActivatedRoute, Router } from '@angular/router';
import { EmployeesStore } from 'src/app/store/employees/employees.store';
import { takeUntil } from 'rxjs/internal/operators';
import { Subject } from 'rxjs';
import { EmployeeFacade } from '../../facade/employeeFacade';

@Component({
  selector: 'app-exploded',
  templateUrl: './exploded.component.html',
  styleUrls: ['./exploded.component.css']
})
export class ExplodedComponent implements OnInit, OnDestroy {

  constructor(private store: EmployeesStore, private facade: EmployeeFacade, private router:Router ,private route: ActivatedRoute) { }
  employee !: Employee;
  handleClose() {
    this.router.navigate(['/employees']);
    console.log('close');
  }
  destroy$ = new Subject<any>();

  contents !: Laval[];

  buildContents(employee: Employee) {

    this.contents = [
      { label: 'First Name', value: employee.firstName },
      { label: 'Last Name', value: employee.lastName },
      { label: 'Position', value: employee.jobId },
      { label: 'Department', value: String(employee.departmentId) },
      { label: 'Email', value: employee.email }
    ];
  }
    ngOnInit() {
      const id = this.route.snapshot.paramMap.get('id');
      
      if (id) {
        this.facade.getAllInfo(Number(id)).subscribe(console.log);
        this.store.selectedEmployee$.
        pipe(takeUntil(this.destroy$))
        .subscribe(data => {
          if (data) {
          this.employee = data;
          this.buildContents(data);
          }
        });

      }
    }
    ngOnDestroy(): void {
      this.destroy$.next();
      this.destroy$.complete();
    }
  }

