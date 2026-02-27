import { Employee, CreateEmployeeDTO, UpdateEmployeeDTO } from "./Employee";

export interface IEmployeeRepository {
  findAll(): Promise<Employee[]>;
  findById(id: string): Promise<Employee | null>;
  findByEmail(email: string): Promise<Employee | null>;
  create(data: CreateEmployeeDTO): Promise<Employee>;
  update(id: string, data: UpdateEmployeeDTO): Promise<Employee | null>;
  delete(id: string): Promise<boolean>;
}
