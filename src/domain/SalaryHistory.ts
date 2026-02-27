export interface SalaryHistory {
  id: string;
  employee_id: string;
  previous_salary: number;
  new_salary: number;
  change_date: Date;
  reason?: string;
}

export interface CreateSalaryHistoryDTO {
  employee_id: string;
  previous_salary: number;
  new_salary: number;
  reason?: string;
}

export interface UpdateSalaryHistoryDTO {
  reason?: string;
}