export interface Employee {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    phoneNumber: string;
    hireDate: string;
    jobId: string;
    salary: number;
    commissionPct: number | null;
    managerId: string | null;
    departmentId: number
}

//TODO: implement the rest of the fields and relations