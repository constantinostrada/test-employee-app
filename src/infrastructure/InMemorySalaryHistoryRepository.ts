import { v4 as uuidv4 } from "uuid";
import { SalaryHistory, CreateSalaryHistoryDTO, UpdateSalaryHistoryDTO } from "../domain/SalaryHistory";
import { ISalaryHistoryRepository } from "../domain/ISalaryHistoryRepository";

export class InMemorySalaryHistoryRepository implements ISalaryHistoryRepository {
  private salaryHistories = new Map<string, SalaryHistory>();

  async create(data: CreateSalaryHistoryDTO): Promise<SalaryHistory> {
    const salaryHistory: SalaryHistory = {
      id: uuidv4(),
      employee_id: data.employee_id,
      previous_salary: data.previous_salary,
      new_salary: data.new_salary,
      change_date: new Date(),
      reason: data.reason,
    };

    this.salaryHistories.set(salaryHistory.id, salaryHistory);
    return salaryHistory;
  }

  async findById(id: string): Promise<SalaryHistory | null> {
    return this.salaryHistories.get(id) || null;
  }

  async findByEmployeeId(employee_id: string): Promise<SalaryHistory[]> {
    return Array.from(this.salaryHistories.values())
      .filter(history => history.employee_id === employee_id)
      .sort((a, b) => b.change_date.getTime() - a.change_date.getTime());
  }

  async findAll(): Promise<SalaryHistory[]> {
    return Array.from(this.salaryHistories.values())
      .sort((a, b) => b.change_date.getTime() - a.change_date.getTime());
  }

  async update(id: string, data: UpdateSalaryHistoryDTO): Promise<SalaryHistory | null> {
    const existing = this.salaryHistories.get(id);
    if (!existing) {
      return null;
    }

    const updated: SalaryHistory = {
      ...existing,
      ...data,
    };

    this.salaryHistories.set(id, updated);
    return updated;
  }

  async delete(id: string): Promise<boolean> {
    return this.salaryHistories.delete(id);
  }
}