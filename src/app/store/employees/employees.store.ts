import { Injectable } from "@angular/core";
import { BehaviorSubject } from "rxjs";
import { EmployeeState } from "./state/employee.state";
import { initialEmployeeState as initialState } from "./state/initial.state";
import { map } from "rxjs/internal/operators";
import { Employee } from "src/app/shared/models/employee";

@Injectable({ providedIn: 'root' })
export class EmployeesStore {
    private _state$: BehaviorSubject<EmployeeState> = new BehaviorSubject<EmployeeState>(initialState);

    readonly state$ = this._state$.asObservable();
    readonly employees$ = this._state$.pipe(map(s => s.employees));
    readonly selectedEmployee$ = this._state$.pipe(map(s => s.selectedEmployee));
    readonly loading$ = this._state$.pipe(map(s => s.loading));
    readonly error$ = this._state$.pipe(map(s => s.error));

    get snapshot(): EmployeeState {
        return this._state$.getValue();
    }

    setLoading(loading: boolean) {
        this.setState({ loading, error: null });
    }

    setError(error: string) {
        this.setState({ error, loading: false });
    }
    
    setEmployees(employees: Employee[]) {
        this.setState({
            employees,
            loading: false,
            error: null
        });
    }

    setSelectedEmployee(employee: Employee | null) {
        this.setState({
            selectedEmployee: employee,
            error: null,
            loading: false
        });
    }

    addEmployee(employee: Employee) {
        this.setState({ employees: this.snapshot.employees.concat(employee) });
    }

    updateEmployee(employee: Employee) {
        const updated = this.snapshot.employees.map(
            e => e.id === employee.id ? employee : e);
        this.setState({ employees: updated });
    }

    deleteEmployee(employeeId: number) {
        const filtered = this.snapshot.employees.filter(
            e => e.id !== employeeId);
            this.setState({ employees: filtered }); 
    }

    reset (){
        this.setState(initialState);
    }

    private setState(partial: Partial<EmployeeState>) {
        this._state$.next({
            ...this.snapshot,
            ...partial
        });
    }
}