# Finance Manager - Testing Guide

This document outlines the testing strategy and procedures for the Finance Manager application. It provides guidelines for different types of testing to ensure the application functions correctly and meets quality standards.

## Table of Contents

- [Testing Strategy](#testing-strategy)
- [Unit Testing](#unit-testing)
- [Integration Testing](#integration-testing)
- [End-to-End Testing](#end-to-end-testing)
- [Performance Testing](#performance-testing)
- [Accessibility Testing](#accessibility-testing)
- [Security Testing](#security-testing)
- [Manual Testing](#manual-testing)
- [Test Environment Setup](#test-environment-setup)
- [Continuous Integration](#continuous-integration)

## Testing Strategy

The Finance Manager application follows a comprehensive testing strategy that includes:

1. **Unit Testing**: Testing individual components and functions in isolation
2. **Integration Testing**: Testing interactions between components and API endpoints
3. **End-to-End Testing**: Testing complete user flows from the UI to the backend
4. **Performance Testing**: Ensuring the application performs well under load
5. **Accessibility Testing**: Ensuring the application is accessible to all users
6. **Security Testing**: Identifying and addressing security vulnerabilities
7. **Manual Testing**: Human verification of functionality and user experience

## Unit Testing

### Frontend Unit Testing

For React components, we use Jest and React Testing Library.

#### Setup

```bash
cd client
npm install --save-dev jest @testing-library/react @testing-library/jest-dom @testing-library/user-event
```

#### Example Component Test

```javascript
// src/components/FinancialSummary.test.jsx
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import FinancialSummary from './FinancialSummary';

describe('FinancialSummary', () => {
  const mockData = {
    totalIncome: 50000,
    totalExpenses: 30000,
    balance: 20000
  };

  test('renders financial summary with correct values', () => {
    render(<FinancialSummary data={mockData} />);
    
    expect(screen.getByText('Total Income')).toBeInTheDocument();
    expect(screen.getByText('₹50,000')).toBeInTheDocument();
    expect(screen.getByText('Total Expenses')).toBeInTheDocument();
    expect(screen.getByText('₹30,000')).toBeInTheDocument();
    expect(screen.getByText('Balance')).toBeInTheDocument();
    expect(screen.getByText('₹20,000')).toBeInTheDocument();
  });
});
```

#### Running Frontend Tests

```bash
cd client
npm test
```

### Backend Unit Testing

For backend routes and functions, we use Jest and Supertest.

#### Setup

```bash
cd server
npm install --save-dev jest supertest
```

#### Example Route Test

```javascript
// routes/financeRoutes.test.js
const request = require('supertest');
const express = require('express');
const financeRoutes = require('./financeRoutes');

const app = express();
app.use(express.json());
app.use('/api/finance', financeRoutes);

describe('Finance Routes', () => {
  beforeEach(() => {
    // Reset test data before each test
  });

  test('GET /api/finance should return financial data', async () => {
    const response = await request(app).get('/api/finance');
    
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('income');
    expect(response.body).toHaveProperty('expenses');
    expect(response.body).toHaveProperty('budget');
  });

  test('POST /api/finance/income should add new income', async () => {
    const newIncome = {
      amount: 5000,
      source: 'Freelance',
      date: '2023-06-15',
      description: 'Website project'
    };

    const response = await request(app)
      .post('/api/finance/income')
      .send(newIncome);
    
    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty('id');
    expect(response.body.amount).toBe(5000);
    expect(response.body.source).toBe('Freelance');
  });
});
```

#### Running Backend Tests

```bash
cd server
npm test
```

## Integration Testing

Integration tests verify that different parts of the application work together correctly.

### API Integration Tests

```javascript
// tests/integration/api.test.js
const request = require('supertest');
const app = require('../../server');

describe('API Integration Tests', () => {
  test('Add income and verify it appears in summary', async () => {
    // Add income
    const incomeResponse = await request(app)
      .post('/api/finance/income')
      .send({
        amount: 10000,
        source: 'Test Income',
        date: '2023-06-20',
        description: 'Integration test'
      });
    
    expect(incomeResponse.status).toBe(201);
    
    // Get summary and verify income is included
    const summaryResponse = await request(app).get('/api/finance/summary');
    
    expect(summaryResponse.status).toBe(200);
    expect(summaryResponse.body.totalIncome).toBeGreaterThanOrEqual(10000);
  });
});
```

## End-to-End Testing

End-to-end tests simulate real user scenarios across the entire application. We use Cypress for E2E testing.

### Setup

```bash
cd client
npm install --save-dev cypress
```

### Example E2E Test

```javascript
// cypress/integration/dashboard.spec.js
describe('Dashboard', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('should display financial summary', () => {
    cy.get('[data-testid="financial-summary"]').should('be.visible');
    cy.contains('Total Income').should('be.visible');
    cy.contains('Total Expenses').should('be.visible');
    cy.contains('Balance').should('be.visible');
  });

  it('should add new income', () => {
    cy.get('[data-testid="add-income-button"]').click();
    cy.get('[data-testid="income-amount"]').type('5000');
    cy.get('[data-testid="income-source"]').type('E2E Test Income');
    cy.get('[data-testid="income-description"]').type('Testing income addition');
    cy.get('[data-testid="submit-income"]').click();
    
    cy.contains('E2E Test Income').should('be.visible');
    cy.contains('₹5,000').should('be.visible');
  });
});
```

### Running E2E Tests

```bash
cd client
npx cypress open
```

## Performance Testing

Performance testing ensures the application performs well under various conditions.

### Tools

- **Lighthouse**: For frontend performance metrics
- **Artillery**: For API load testing

### Lighthouse Setup

```bash
npm install -g lighthouse
```

### Example Lighthouse Command

```bash
lighthouse http://localhost:5173 --view
```

### Artillery Setup

```bash
npm install -g artillery
```

### Example Artillery Test

```yaml
# performance/api-load-test.yml
config:
  target: "http://localhost:5001"
  phases:
    - duration: 60
      arrivalRate: 5
      name: "Warm up"
    - duration: 120
      arrivalRate: 10
      rampTo: 50
      name: "Ramp up load"
    - duration: 60
      arrivalRate: 50
      name: "Sustained load"

scenarios:
  - name: "Get financial data"
    flow:
      - get:
          url: "/api/finance"
          expect:
            - statusCode: 200

  - name: "Get financial summary"
    flow:
      - get:
          url: "/api/finance/summary"
          expect:
            - statusCode: 200
```

### Running Artillery Tests

```bash
artillery run performance/api-load-test.yml
```

## Accessibility Testing

Accessibility testing ensures the application is usable by people with disabilities.

### Tools

- **axe-core**: For automated accessibility testing
- **WAVE**: For manual accessibility evaluation

### axe-core Setup

```bash
cd client
npm install --save-dev @axe-core/react
```

### Example axe-core Integration

```javascript
// src/index.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

if (process.env.NODE_ENV !== 'production') {
  import('@axe-core/react').then(axe => {
    axe.default(React, ReactDOM, 1000);
    console.log('Accessibility testing enabled');
  });
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

## Security Testing

Security testing identifies vulnerabilities in the application.

### Tools

- **OWASP ZAP**: For automated security scanning
- **npm audit**: For checking package vulnerabilities

### npm audit

```bash
cd client
npm audit

cd ../server
npm audit
```

### OWASP ZAP

Download and install OWASP ZAP from [https://www.zaproxy.org/](https://www.zaproxy.org/)

## Manual Testing

Manual testing involves human testers verifying functionality and user experience.

### Test Cases

#### Dashboard

1. **Financial Summary Display**
   - Verify that total income, total expenses, and balance are displayed correctly
   - Verify that the values update when new income or expenses are added

2. **Add Income**
   - Verify that the Add Income form opens when the button is clicked
   - Verify that all fields (amount, source, date, description) can be filled
   - Verify that the form validates input (e.g., amount must be a number)
   - Verify that the income is added to the list after submission
   - Verify that the financial summary updates after adding income

3. **Add Expense**
   - Verify that the Add Expense form opens when the button is clicked
   - Verify that all fields (amount, category, date, description) can be filled
   - Verify that the form validates input
   - Verify that the expense is added to the list after submission
   - Verify that the financial summary and expense chart update after adding an expense

4. **Budget Management**
   - Verify that the budget can be set or updated
   - Verify that the budget progress bar updates correctly

5. **Reset Dashboard**
   - Verify that all financial data is reset when the Reset Dashboard button is clicked

#### Stock Tracker

1. **Stock Search**
   - Verify that stocks can be searched by symbol or name
   - Verify that search results are displayed correctly

2. **Stock Details**
   - Verify that stock details are displayed correctly after selection
   - Verify that the stock chart is displayed correctly

3. **AI Analysis**
   - Verify that AI analysis is displayed for the selected stock

#### Financial Calculators

1. **Tax Calculator**
   - Verify that all input fields work correctly
   - Verify that the calculator produces correct results for different inputs
   - Verify that switching between tax regimes updates the calculation

2. **EMI Calculator**
   - Verify that all input fields work correctly
   - Verify that the calculator produces correct EMI, total interest, and total amount
   - Verify that the amortization schedule is displayed correctly

#### AI Advisor

1. **Chat Interface**
   - Verify that questions can be typed and submitted
   - Verify that the AI responds with relevant financial advice
   - Verify that suggested questions work when clicked

## Test Environment Setup

### Development Environment

```bash
# Start backend server
cd server
npm run dev

# Start frontend development server
cd ../client
npm run dev
```

### Test Environment

Create a separate test environment with test data:

```bash
# Start backend server in test mode
cd server
NODE_ENV=test npm run dev

# Start frontend in test mode
cd ../client
VITE_APP_API_URL=http://localhost:5001/api npm run dev
```

## Continuous Integration

Set up continuous integration to run tests automatically on code changes.

### GitHub Actions Example

```yaml
# .github/workflows/test.yml
name: Test

on:
  push:
    branches: [ main, develop ]
  pull_request:
    branches: [ main, develop ]

jobs:
  test:
    runs-on: ubuntu-latest

    steps:
    - uses: actions/checkout@v2
    
    - name: Set up Node.js
      uses: actions/setup-node@v2
      with:
        node-version: '14'
    
    - name: Install server dependencies
      run: cd server && npm install
    
    - name: Run server tests
      run: cd server && npm test
    
    - name: Install client dependencies
      run: cd client && npm install
    
    - name: Run client tests
      run: cd client && npm test
    
    - name: Run E2E tests
      run: |
        cd server && npm run dev &
        sleep 5
        cd ../client && npm run dev &
        sleep 5
        cd ../client && npx cypress run
```

## Conclusion

This testing guide provides a comprehensive approach to testing the Finance Manager application. By following these guidelines, you can ensure that the application is reliable, performant, accessible, and secure.