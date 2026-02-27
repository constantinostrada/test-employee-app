export interface EmployeeStats {
  total_employees: number;
  average_salary: number;
  total_payroll: number;
  highest_paid: {
    name: string;
    salary: number;
  };
  lowest_paid: {
    name: string;
    salary: number;
  };
}