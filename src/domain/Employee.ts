export interface Employee {
  id: string;
  name: string;
  email: string;
  department: string;
  position: string;
  base_salary: number;
  hire_date: Date;
  is_active: boolean;
}

export interface CreateEmployeeDTO {
  name: string;
  email: string;
  department: string;
  position: string;
  base_salary: number;
}

export interface UpdateEmployeeDTO {
  name?: string;
  email?: string;
  department?: string;
  position?: string;
  base_salary?: number;
  is_active?: boolean;
}
