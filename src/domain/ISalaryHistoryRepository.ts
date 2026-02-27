import { SalaryHistory, CreateSalaryHistoryDTO, UpdateSalaryHistoryDTO } from "./SalaryHistory";

export interface ISalaryHistoryRepository {
  create(data: CreateSalaryHistoryDTO): Promise<SalaryHistory>;
  findById(id: string): Promise<SalaryHistory | null>;
  findByEmployeeId(employee_id: string): Promise<SalaryHistory[]>;
  findAll(): Promise<SalaryHistory[]>;
  update(id: string, data: UpdateSalaryHistoryDTO): Promise<SalaryHistory | null>;
  delete(id: string): Promise<boolean>;
}