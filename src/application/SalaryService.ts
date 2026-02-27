import { Employee } from "../domain/Employee";
import { IEmployeeRepository } from "../domain/IEmployeeRepository";

export interface SalaryCalculation {
  employee_id: string;
  employee_name: string;
  base_salary: number;
  deductions: number;
  net_salary: number;
}

export interface BonusCalculation {
  employee_id: string;
  employee_name: string;
  bonus_amount: number;
  years_of_service: number;
}

export class SalaryService {
  private readonly TAX_RATE = 0.15; // 15% tax
  private readonly HEALTH_INSURANCE_RATE = 0.05; // 5% health insurance
  private readonly BONUS_RATE = 0.10; // 10% bonus

  constructor(private readonly repository: IEmployeeRepository) {}

  async calculateSalary(employee_id: string): Promise<SalaryCalculation> {
    const employee = await this.repository.findById(employee_id);
    if (!employee) {
      throw new Error("Employee not found");
    }

    const tax = employee.base_salary * this.TAX_RATE;
    const health_insurance = employee.base_salary * this.HEALTH_INSURANCE_RATE;
    const deductions = tax + health_insurance;
    const net_salary = employee.base_salary - deductions;

    return {
      employee_id: employee.id,
      employee_name: employee.name,
      base_salary: employee.base_salary,
      deductions,
      net_salary,
    };
  }

  async calculatePayroll(): Promise<SalaryCalculation[]> {
    const employees = await this.repository.findAll();
    const active_employees = employees.filter((e) => e.is_active);

    return Promise.all(
      active_employees.map((e) => this.calculateSalary(e.id))
    );
  }

  async getTotalPayroll(): Promise<number> {
    const calculations = await this.calculatePayroll();
    return calculations.reduce((sum, calc) => sum + calc.net_salary, 0);
  }

  async calculateBonus(employee_id: string): Promise<BonusCalculation> {
    const employee = await this.repository.findById(employee_id);
    if (!employee) {
      throw new Error("Employee not found");
    }

    const currentDate = new Date();
    const hireDate = new Date(employee.hire_date);
    const yearsOfService = Math.floor(
      (currentDate.getTime() - hireDate.getTime()) / (1000 * 60 * 60 * 24 * 365.25)
    );

    const bonusAmount = yearsOfService > 1 
      ? employee.base_salary * this.BONUS_RATE 
      : 0;

    return {
      employee_id: employee.id,
      employee_name: employee.name,
      bonus_amount: bonusAmount,
      years_of_service: yearsOfService,
    };
  }
}