import { Employee } from "./employee";
import { Location } from './locations';

export interface Department {
      id: number,
      departmentName: string,
      manager: Employee | null,
      location: Location | null
}