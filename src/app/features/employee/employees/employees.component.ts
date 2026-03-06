import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { BehaviorSubject, Subject, Subscription } from 'rxjs';
import { takeUntil } from 'rxjs/internal/operators';
import { Employee } from 'src/app/shared/models/employee';
import { EmployeeService } from 'src/app/core/services/employee/employe-service.service';
import { Router } from '@angular/router';
import { EmployeeFacade } from '../../facade/employeeFacade';
import { EmployeesStore } from '../../../store/employees/employees.store';
import { AuthStore } from 'src/app/store/auth/auth.store';

@Component({
  selector: 'app-employees',
  templateUrl: './employees.component.html',
  styleUrls: ['./employees.component.css']
})
export class EmployeesComponent implements OnInit, OnDestroy {

  constructor(private facade: EmployeeFacade,
    private store: EmployeesStore,
    private auth: AuthStore,
    private router: Router) { }

  private destroy$ = new Subject<any>();
  loggedUser$ = this.auth.username$;
  employees: Employee[] = [];
  currentPage: number = 1;
  itemsPerPage: number = 10;
  current$: Employee[] = [];
  pageControl: FormControl = new FormControl(1);
  paginate() {
    this.current$ = this.employees.slice((this.currentPage - 1) * this.itemsPerPage, this.currentPage * this.itemsPerPage);
  }
  handlePageChange(page: any) {
    this.currentPage = +page;
    this.paginate();
  }
  handleViewDetails(id: number) {
    this.facade.selectEmployee(id);
    this.router.navigate(['/employee', id]);


    console.log('View details for employee with id: ' + id);
  }

  ngOnInit() {
    this.getEmployees();
    console.log("logged user: " + this.loggedUser$);
  }
  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  getEmployees() {
    this.facade.loadEmployees();
    this.store.employees$
      .pipe(takeUntil(this.destroy$))
      .subscribe(employees => {
        this.employees = employees;
        this.paginate();
      });
  }

}
