import { Injectable } from "@angular/core";
import { EMPTY, forkJoin, Observable } from "rxjs";
import { map, mergeMap, switchMap } from "rxjs/operators";
import { EmployeeService } from "src/app/core/services/employee/employe-service.service";
import { Employee } from "src/app/shared/models/employee";
import { EmployeeExt } from "src/app/shared/models/employeeExt";
import { EmployeesStore } from "src/app/store/employees/employees.store";
import { LocationModel } from '../../core/model/locationsModel';
import { CountryModel } from '../../core/model/countryModel';
import { detachProjectedView } from "@angular/core/src/view/view_attach";
import { DepartmentModel } from '../../core/model/departmentModel';
import { RegionModel } from '../../core/model/regionModel';
import { Job } from '../../shared/models/job';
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
        if (emp !== undefined) {
            this.store.setSelectedEmployee(emp);
        }
    }

    public getAllInfo(id: number): Observable<EmployeeExt> {
        const employee: Employee = this.store.snapshot.employees.find(e => e.id === id)!;
        if (employee === undefined) {
            return EMPTY as Observable<EmployeeExt>;
        }

        return this.api.getDepartment(employee.departmentId)
            .pipe(
                switchMap(dept => this.api.getLocation(dept.locationId)
                    .pipe(map(location => ({ dept, location })))
                ),
                switchMap(({ dept, location }) => this.api.getCountry(location.countryId)
            .pipe(map(country => ({ dept, location, country })))
            ),
                switchMap(({ dept, location, country }) => this.api.getRegion(country.regionId)
            .pipe(map(region => ({ dept, location, country, region })))
            ),
                switchMap( ({ dept, location, country, region }) => this.api.getJob(employee.jobId)
            .pipe(map(job =>  ({ dept, location, country, region, job })))
            ),
                map( ({ dept, location, country, region, job }) => this.buildExplodedEmp(employee, dept, location,country,region,job))
            );
    }

    buildExplodedEmp( employee: Employee, dept: DepartmentModel, location: LocationModel, country: CountryModel, region: RegionModel, job:Job ){
        return {
                    id: employee.id,
                    firstName: employee.firstName,
                    lastName: employee.lastName,
                    email: employee.email,
                    phoneNumber: employee.phoneNumber,
                    hireDate: employee.hireDate,
                    job: {
                        id: job.id,
                        jobTitle: job.jobTitle,
                        minSalary: job.minSalary,
                        maxSalary: job.maxSalary
                    },
                    salary: employee.salary,
                    commissionPct: employee.commissionPct,
                    manager: null,
                    department: {
                        id: dept.id,
                        departmentName: dept.departmentName,
                        manager: null,
                        location: {
                            id: location.id,
                            streetAddress: location.streetAddress,
                            postalCode: location.postalCode,
                            city: location.city,
                            stateProvince: location.stateProvince,
                            country: {
                                id: country.id,
                                countryName: country.countryName,
                                region: {
                                    id: region.id,
                                    regionName: region.regionName
                                }
                            }
                        }
                    },

                }
    }

}
