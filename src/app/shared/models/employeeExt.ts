import { Department } from "./department";
import { Employee } from "./employee";
import { Job } from "./job";

export interface EmployeeExt {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    phoneNumber: string;
    hireDate: string;
    job: Job;
    salary: number;
    commissionPct: number | null;
    manager: Employee | null;
    department: Department;
}
