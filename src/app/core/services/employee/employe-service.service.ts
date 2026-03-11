import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from 'rxjs';
import { Employee } from "../../../shared/models/employee";
import { Job } from "src/app/shared/models/job";
import { DepartmentModel } from "../../model/departmentModel";
import { LocationModel } from "../../model/locationsModel";
import { CountryModel } from "../../model/countryModel";
import { RegionModel } from "../../model/regionModel";

@Injectable({ providedIn: 'root' })
export class EmployeeService {

    constructor(private client: HttpClient) {}
    
    baseUrl: string =  'http://localhost:3000/';

    getAll():Observable<Employee[]> {
        const ep = 'employees';
        return this.client.get<Employee[]>(this.baseUrl + ep);
    }
    getById(id: number):Observable<Employee> {
        const ep = 'employees/' + id;
        return this.client.get<Employee>(this.baseUrl + ep)
    }
    getJob(id: string):Observable<Job> {
        const ep = this.baseUrl + "jobs/" + id;
        return this.client.get<Job>(ep);
    }
    getDepartment(id: number): Observable<DepartmentModel>{
        const ep = this.baseUrl + "departments/" + id ;
        return this.client.get<DepartmentModel>(ep);
    }
    getLocation(id: number): Observable<LocationModel>{
        const ep = `${this.baseUrl}locations/${id}`;
        return this.client.get<LocationModel>(ep);
    }
    getCountry(id:number):Observable<CountryModel>{
        const ep = this.baseUrl +"countries/" +id;
        return this.client.get<CountryModel>(ep); 
    }
    getRegion(id:number): Observable<RegionModel>{
        const ep = `${this.baseUrl}regions/${id}`;
        return this.client.get<RegionModel>(ep);
    }
}