# Employee Salary Application

A simple employee salary management application built with TypeScript and Express.

## Features

- Employee CRUD operations
- Salary calculation with tax and health insurance deductions
- Payroll management

## Installation

```bash
npm install
```

## Running

```bash
# Development
npm run dev

# Production
npm run build
npm start
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /health | Health check |
| GET | /employees | List all employees |
| GET | /employees/:id | Get employee by ID |
| POST | /employees | Create employee |
| PUT | /employees/:id | Update employee |
| DELETE | /employees/:id | Delete employee |
| GET | /salary/:id | Calculate salary for employee |
| GET | /payroll | Get full payroll |
| GET | /payroll/total | Get total payroll amount |

## Architecture

```
src/
├── domain/           # Business entities and interfaces
├── application/      # Business logic services
└── infrastructure/   # External implementations (Express, Repository)
```
