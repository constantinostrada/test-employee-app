import { v4 as uuidv4 } from "uuid";
import { Employee, CreateEmployeeDTO, UpdateEmployeeDTO } from "../domain/Employee";
import { IEmployeeRepository } from "../domain/IEmployeeRepository";

export class InMemoryEmployeeRepository implements IEmployeeRepository {
  private employees: Map<string, Employee> = new Map();

  async findAll(): Promise<Employee[]> {
    return Array.from(this.employees.values());
  }

  async findById(id: string): Promise<Employee | null> {
    return this.employees.get(id) || null;
  }

  async findByEmail(email: string): Promise<Employee | null> {
    for (const employee of this.employees.values()) {
      if (employee.email === email) {
        return employee;
      }
    }
    return null;
  }

  async create(data: CreateEmployeeDTO): Promise<Employee> {
    const employee: Employee = {
      id: uuidv4(),
      name: data.name,
      email: data.email,
      department: data.department,
      position: data.position,
      base_salary: data.base_salary,
      hire_date: new Date(),
      is_active: true,
    };

    this.employees.set(employee.id, employee);
    return employee;
  }

  async update(id: string, data: UpdateEmployeeDTO): Promise<Employee | null> {
    const employee = this.employees.get(id);
    if (!employee) {
      return null;
    }

    const updated: Employee = {
      ...employee,
      ...data,
    };

    this.employees.set(id, updated);
    return updated;
  }

  async delete(id: string): Promise<boolean> {
    return this.employees.delete(id);
  }
}
