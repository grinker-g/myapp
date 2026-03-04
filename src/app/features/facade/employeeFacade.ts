import { Injectable } from "@angular/core";
import { EmployeeService } from "src/app/core/services/employee/employe-service.service";
import { EmployeesStore } from "src/app/store/employees/employees.store";
@Injectable()
export class EmployeeFacade {
    constructor(private api: EmployeeService, private store: EmployeesStore) { }

    public loadEmployees() {
        this.api.getAll().subscribe(employees => {
            this.store.setEmployees(employees);
        });
    }

    public selectEmployee(id: number) {
            const emp = this.store.snapshot.employees.find(e => e.id === id);
            if(emp !== undefined){
                this.store.setSelectedEmployee(emp);
            }
    }

}
