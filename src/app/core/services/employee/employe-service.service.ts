import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable, BehaviorSubject } from 'rxjs';
import { Employee } from "../../../shared/models/employee";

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
    buildState(): Observable<Employee[]> {
        return this.getAll();
    }
}