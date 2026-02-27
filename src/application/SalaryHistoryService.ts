import { SalaryHistory, CreateSalaryHistoryDTO } from "../domain/SalaryHistory";
import { ISalaryHistoryRepository } from "../domain/ISalaryHistoryRepository";
import { IEmployeeRepository } from "../domain/IEmployeeRepository";

export class SalaryHistoryService {
  constructor(
    private readonly salaryHistoryRepository: ISalaryHistoryRepository,
    private readonly employeeRepository: IEmployeeRepository
  ) {}

  async createSalaryChange(data: CreateSalaryHistoryDTO): Promise<SalaryHistory> {
    const employee = await this.employeeRepository.findById(data.employee_id);
    if (!employee) {
      throw new Error("Employee not found");
    }

    return await this.salaryHistoryRepository.create(data);
  }

  async getEmployeeSalaryHistory(employee_id: string): Promise<SalaryHistory[]> {
    const employee = await this.employeeRepository.findById(employee_id);
    if (!employee) {
      throw new Error("Employee not found");
    }

    return await this.salaryHistoryRepository.findByEmployeeId(employee_id);
  }

  async getAllSalaryHistories(): Promise<SalaryHistory[]> {
    return await this.salaryHistoryRepository.findAll();
  }

  async getSalaryHistoryById(id: string): Promise<SalaryHistory | null> {
    return await this.salaryHistoryRepository.findById(id);
  }

  async getLatestSalaryChange(employee_id: string): Promise<SalaryHistory | null> {
    const histories = await this.getEmployeeSalaryHistory(employee_id);
    return histories.length > 0 ? histories[0] : null;
  }

  async getSalaryChangesInPeriod(start_date: Date, end_date: Date): Promise<SalaryHistory[]> {
    const allHistories = await this.salaryHistoryRepository.findAll();
    return allHistories.filter(history => 
      history.change_date >= start_date && history.change_date <= end_date
    );
  }
}