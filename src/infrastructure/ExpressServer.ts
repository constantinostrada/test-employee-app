import express, { Express, Request, Response } from "express";
import { EmployeeService } from "../application/EmployeeService";
import { SalaryService } from "../application/SalaryService";

export class ExpressServer {
  private app: Express;

  constructor(
    private readonly employeeService: EmployeeService,
    private readonly salaryService: SalaryService
  ) {
    this.app = express();
    this.app.use(express.json());
    this.setupRoutes();
  }

  private setupRoutes(): void {
    // Employee routes
    this.app.get("/employees", this.getAllEmployees.bind(this));
    this.app.get("/employees/stats", this.getEmployeeStats.bind(this));
    this.app.get("/employees/:id", this.getEmployeeById.bind(this));
    this.app.post("/employees", this.createEmployee.bind(this));
    this.app.put("/employees/:id", this.updateEmployee.bind(this));
    this.app.delete("/employees/:id", this.deleteEmployee.bind(this));

    // Salary routes
    this.app.get("/salary/:id", this.calculateSalary.bind(this));
    this.app.get("/payroll", this.getPayroll.bind(this));
    this.app.get("/payroll/total", this.getTotalPayroll.bind(this));

    // Health check
    this.app.get("/health", (req, res) => {
      res.json({ status: "ok", timestamp: new Date().toISOString() });
    });
  }

  private async getAllEmployees(req: Request, res: Response): Promise<void> {
    try {
      const employees = await this.employeeService.getAllEmployees();
      res.json(employees);
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  }

  private async getEmployeeById(req: Request, res: Response): Promise<void> {
    try {
      const employee = await this.employeeService.getEmployeeById(req.params.id);
      if (!employee) {
        res.status(404).json({ error: "Employee not found" });
        return;
      }
      res.json(employee);
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  }

  private async createEmployee(req: Request, res: Response): Promise<void> {
    try {
      const employee = await this.employeeService.createEmployee(req.body);
      res.status(201).json(employee);
    } catch (error) {
      res.status(400).json({ error: (error as Error).message });
    }
  }

  private async updateEmployee(req: Request, res: Response): Promise<void> {
    try {
      const employee = await this.employeeService.updateEmployee(req.params.id, req.body);
      if (!employee) {
        res.status(404).json({ error: "Employee not found" });
        return;
      }
      res.json(employee);
    } catch (error) {
      res.status(400).json({ error: (error as Error).message });
    }
  }

  private async deleteEmployee(req: Request, res: Response): Promise<void> {
    try {
      const success = await this.employeeService.deleteEmployee(req.params.id);
      if (!success) {
        res.status(404).json({ error: "Employee not found" });
        return;
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  }

  private async calculateSalary(req: Request, res: Response): Promise<void> {
    try {
      const calculation = await this.salaryService.calculateSalary(req.params.id);
      res.json(calculation);
    } catch (error) {
      res.status(400).json({ error: (error as Error).message });
    }
  }

  private async getPayroll(req: Request, res: Response): Promise<void> {
    try {
      const payroll = await this.salaryService.calculatePayroll();
      res.json(payroll);
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  }

  private async getTotalPayroll(req: Request, res: Response): Promise<void> {
    try {
      const total = await this.salaryService.getTotalPayroll();
      res.json({ total_payroll: total });
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  }

  private async getEmployeeStats(req: Request, res: Response): Promise<void> {
    try {
      const stats = await this.salaryService.getEmployeeStats();
      res.json(stats);
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  }

  public start(port: number): void {
    this.app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });
  }
}