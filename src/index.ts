import { InMemoryEmployeeRepository } from "./infrastructure/InMemoryEmployeeRepository";
import { EmployeeService } from "./application/EmployeeService";
import { SalaryService } from "./application/SalaryService";
import { ExpressServer } from "./infrastructure/ExpressServer";

// Create repository
const employeeRepository = new InMemoryEmployeeRepository();

// Create services
const employeeService = new EmployeeService(employeeRepository);
const salaryService = new SalaryService(employeeRepository);

// Create and start server
const server = new ExpressServer(employeeService, salaryService);
const PORT = process.env.PORT ? parseInt(process.env.PORT) : 3000;

server.start(PORT);

console.log("Employee Salary Application Started");
console.log("Available endpoints:");
console.log("  GET  /health          - Health check");
console.log("  GET  /employees       - List all employees");
console.log("  GET  /employees/:id   - Get employee by ID");
console.log("  POST /employees       - Create employee");
console.log("  PUT  /employees/:id   - Update employee");
console.log("  DELETE /employees/:id - Delete employee");
console.log("  GET  /salary/:id      - Calculate salary for employee");
console.log("  GET  /payroll         - Get full payroll");
console.log("  GET  /payroll/total   - Get total payroll amount");
