import { Employee, CreateEmployeeDTO, UpdateEmployeeDTO } from "../domain/Employee";
import { IEmployeeRepository } from "../domain/IEmployeeRepository";

export class EmployeeService {
  constructor(private readonly repository: IEmployeeRepository) {}

  async getAllEmployees(): Promise<Employee[]> {
    return this.repository.findAll();
  }

  async getEmployeeById(id: string): Promise<Employee | null> {
    return this.repository.findById(id);
  }

  async createEmployee(data: CreateEmployeeDTO): Promise<Employee> {
    // Check if email already exists
    const existing = await this.repository.findByEmail(data.email);
    if (existing) {
      throw new Error("Employee with this email already exists");
    }
    return this.repository.create(data);
  }

  async updateEmployee(id: string, data: UpdateEmployeeDTO): Promise<Employee> {
    const employee = await this.repository.update(id, data);
    if (!employee) {
      throw new Error("Employee not found");
    }
    return employee;
  }

  async deleteEmployee(id: string): Promise<void> {
    const deleted = await this.repository.delete(id);
    if (!deleted) {
      throw new Error("Employee not found");
    }
  }

  async getActiveEmployees(): Promise<Employee[]> {
    const all = await this.repository.findAll();
    return all.filter((e) => e.is_active);
  }
}
