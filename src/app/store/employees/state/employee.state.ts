import { Employee } from '../../../shared/models/employee';
export interface EmployeeState {
    employees: Employee[];
    selectedEmployee: Employee | null;
    loading: boolean;
    error: string | null;
}