import { EmployeeState } from "./employee.state";

export const initialState: EmployeeState = {
  employees: [],
  selectedEmployee: null,
  loading: false,
  error: null
};