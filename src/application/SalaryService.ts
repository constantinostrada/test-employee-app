import { IEmployeeRepository } from "../domain/IEmployeeRepository";
import { SalaryCalculation } from "../domain/SalaryCalculation";
import { EmployeeStats } from "../domain/EmployeeStats";

export class SalaryService {
  private readonly TAX_RATE = 0.15; // 15% tax
  private readonly HEALTH_INSURANCE_RATE = 0.05; // 5% health insurance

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

  async getEmployeeStats(): Promise<EmployeeStats> {
    const employees = await this.repository.findAll();
    const active_employees = employees.filter((e) => e.is_active);

    if (active_employees.length === 0) {
      throw new Error("No active employees found");
    }

    const total_employees = active_employees.length;
    const total_salaries = active_employees.reduce((sum, emp) => sum + emp.base_salary, 0);
    const average_salary = total_salaries / total_employees;

    const sortedBySalary = active_employees.sort((a, b) => b.base_salary - a.base_salary);
    const highest_paid = {
      name: sortedBySalary[0].name,
      salary: sortedBySalary[0].base_salary
    };
    const lowest_paid = {
      name: sortedBySalary[sortedBySalary.length - 1].name,
      salary: sortedBySalary[sortedBySalary.length - 1].base_salary
    };

    return {
      total_employees,
      average_salary,
      total_payroll: total_salaries,
      highest_paid,
      lowest_paid
    };
  }
}