# Finance Manager Documentation

## Project Overview

Finance Manager is a comprehensive web application designed to help users track their finances, investments, and budget in one place. The application provides tools for managing income and expenses, tracking stock investments, calculating financial metrics, and receiving AI-powered financial advice.

## Table of Contents

1. [Project Structure](#project-structure)
2. [Technology Stack](#technology-stack)
3. [Features](#features)
4. [Installation](#installation)
5. [Configuration](#configuration)
6. [API Documentation](#api-documentation)
7. [Component Documentation](#component-documentation)
8. [Usage Guide](#usage-guide)
9. [Troubleshooting](#troubleshooting)

## Project Structure

The project follows a client-server architecture with separate directories for frontend and backend code:

```
/Finance_Manager/
├── client/               # Frontend React application
│   ├── public/           # Static assets
│   ├── src/              # Source code
│   │   ├── assets/       # Images and other assets
│   │   ├── components/   # Reusable UI components
│   │   ├── pages/        # Page components
│   │   ├── App.jsx       # Main application component
│   │   ├── App.css       # Global styles
│   │   ├── index.css     # Base styles
│   │   ├── main.jsx      # Entry point
│   │   └── axiosConfig.js # Axios configuration
│   ├── index.html        # HTML template
│   └── package.json      # Frontend dependencies
└── server/               # Backend Express application
    ├── config/           # Configuration files
    ├── controllers/      # Route controllers
    ├── middleware/       # Express middleware
    ├── routes/           # API routes
    │   ├── aiRoutes.js   # AI advisor routes
    │   ├── calculatorRoutes.js # Financial calculator routes
    │   ├── financeRoutes.js # Finance data routes
    │   └── stockRoutes.js # Stock data routes
    ├── utils/            # Utility functions
    ├── server.js         # Server entry point
    └── package.json      # Backend dependencies
```

## Technology Stack

### Frontend
- **React**: UI library for building the user interface
- **React Router**: For client-side routing
- **Styled Components**: For component-specific styling
- **Chart.js & React-Chartjs-2**: For data visualization
- **Axios**: For HTTP requests to the backend API
- **React Icons**: For UI icons

### Backend
- **Node.js**: JavaScript runtime
- **Express**: Web framework for building the API
- **Axios**: For making HTTP requests to external APIs
- **Dotenv**: For environment variable management
- **CORS**: For Cross-Origin Resource Sharing
- **OpenAI API**: For AI-powered financial advice

## Features

### Dashboard
- **Financial Summary**: Overview of income, expenses, and balance
- **Income Management**: Add and track income sources
- **Expense Tracking**: Add and categorize expenses
- **Budget Management**: Set and track budget goals
- **Data Visualization**: Charts for expense categories
- **Recent Transactions**: View recent income and expenses

### Stock Tracker
- **Stock Search**: Search for stocks by symbol or name
- **Stock Details**: View detailed information about stocks
- **AI Analysis**: Get AI-powered analysis of stocks

### Financial Calculators
- **Tax Calculator**: Calculate income tax based on Indian tax regimes
- **EMI Calculator**: Calculate loan EMIs and repayment schedules
- **SIP Calculator**: Calculate returns on Systematic Investment Plans
- **Lumpsum Calculator**: Calculate returns on lumpsum investments

### AI Advisor
- **Financial Advice**: Get AI-powered financial advice
- **Budget Recommendations**: Receive personalized budget recommendations
- **Stock Analysis**: Get AI analysis of stocks

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm (v6 or higher)

### Client Setup
```bash
# Navigate to client directory
cd client

# Install dependencies
npm install

# Start development server
npm run dev
```

### Server Setup
```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Create .env file (see Configuration section)

# Start development server
npm run dev
```

## Configuration

### Environment Variables
Create a `.env` file in the server directory with the following variables:

```
PORT=5001
STOCK_API_KEY=your_alpha_vantage_api_key
OPENAI_API_KEY=your_openai_api_key
```

- **PORT**: The port on which the server will run (default: 5001)
- **STOCK_API_KEY**: API key for Alpha Vantage (for stock data)
- **OPENAI_API_KEY**: API key for OpenAI (for AI advisor)

## API Documentation

### Finance Routes

#### GET /api/finance
Returns all financial data including income, expenses, budget, and portfolio.

#### POST /api/finance/income
Adds a new income entry.

Request body:
```json
{
  "amount": 50000,
  "source": "Salary",
  "date": "2023-05-01",
  "description": "Monthly salary"
}
```

#### POST /api/finance/expenses
Adds a new expense entry.

Request body:
```json
{
  "amount": 5000,
  "category": "Food",
  "date": "2023-05-05",
  "description": "Groceries"
}
```

#### POST /api/finance/budget
Sets the budget.

Request body:
```json
{
  "total": 40000,
  "categories": {
    "Food": 10000,
    "Rent": 15000,
    "Transportation": 5000
  }
}
```

#### GET /api/finance/summary
Returns a summary of financial data including total income, total expenses, balance, and savings rate.

#### POST /api/finance/reset
Resets all financial data to initial empty state.

### Stock Routes

#### GET /api/stocks/:symbol
Returns detailed information about a stock.

#### GET /api/stocks/search/:query
Searches for stocks by name or symbol.

### Calculator Routes

#### POST /api/calculators/tax
Calculates income tax based on Indian tax regimes.

Request body:
```json
{
  "income": 1000000,
  "deductions": 150000,
  "regime": "old"
}
```

#### POST /api/calculators/emi
Calculates loan EMI and repayment schedule.

Request body:
```json
{
  "principal": 1000000,
  "rate": 8.5,
  "tenure": 60
}
```

#### POST /api/calculators/sip
Calculates returns on Systematic Investment Plans.

Request body:
```json
{
  "amount": 10000,
  "rate": 12,
  "years": 10
}
```

#### POST /api/calculators/lumpsum
Calculates returns on lumpsum investments.

Request body:
```json
{
  "amount": 100000,
  "rate": 10,
  "years": 5
}
```

### AI Routes

#### POST /api/ai/stock-analysis
Gets AI-powered analysis of a stock.

Request body:
```json
{
  "symbol": "RELIANCE",
  "name": "Reliance Industries Limited"
}
```

#### POST /api/ai/budget-recommendations
Gets AI-powered budget recommendations.

Request body:
```json
{
  "income": 50000,
  "expenses": 30000,
  "goals": "Save for a house down payment and retirement"
}
```

## Component Documentation

### Dashboard Components

#### Dashboard
Main dashboard page that displays financial summary, income/expense management, and budget tracking.

#### FinancialSummary
Displays summary of financial data including total income, total expenses, balance, and savings rate.

#### ExpenseChart
Visualizes expenses by category using a pie chart.

#### BudgetProgress
Displays budget progress with a progress bar and allows updating the budget.

#### RecentTransactions
Displays recent income and expense transactions.

#### IncomeForm
Form for adding new income entries.

#### ExpenseForm
Form for adding new expense entries.

### Stock Components

#### Stocks
Main stocks page for searching and viewing stock information.

#### StockSearch
Search component for finding stocks by symbol or name.

#### StockDetails
Displays detailed information about a stock.

#### StockAnalysis
Displays AI-powered analysis of a stock.

### Calculator Components

#### Calculators
Main calculators page with tabs for different calculators.

#### TaxCalculator
Calculates income tax based on Indian tax regimes.

#### EMICalculator
Calculates loan EMI and repayment schedule.

#### SIPCalculator
Calculates returns on Systematic Investment Plans.

#### LumpsumCalculator
Calculates returns on lumpsum investments.

### AI Advisor Components

#### AIAdvisor
Main AI advisor page with chat interface for getting financial advice.

### Layout Components

#### Navbar
Top navigation bar with logo and menu.

#### Sidebar
Side navigation with links to different sections of the application.

#### Footer
Bottom footer with copyright information and social links.

## Usage Guide

### Dashboard
1. **View Financial Summary**: See your total income, expenses, and balance at a glance.
2. **Add Income**: Click "Add Income" button, fill the form with amount, source, date, and description.
3. **Add Expense**: Click "Add Expense" button, fill the form with amount, category, date, and description.
4. **Set Budget**: In the Budget Progress card, click "Set Budget" and enter your monthly budget amount.
5. **Reset Dashboard**: Click "Reset Dashboard" to clear all financial data.

### Stock Tracker
1. **Search for Stocks**: Enter a stock symbol or name in the search box and click "Search".
2. **View Stock Details**: After searching, view detailed information about the stock.
3. **Get AI Analysis**: Scroll down to see AI-powered analysis of the stock.

### Financial Calculators
1. **Select Calculator**: Click on the tab for the calculator you want to use (Tax, EMI, SIP, Lumpsum).
2. **Enter Values**: Fill in the required values for the calculator.
3. **Calculate**: Click "Calculate" to see the results.

### AI Advisor
1. **Ask a Question**: Type your financial question in the input box and click "Send".
2. **Use Suggested Questions**: Click on one of the suggested questions to quickly get advice.

## Troubleshooting

### Common Issues

#### API Key Issues
- **Symptom**: AI advisor or stock data not working
- **Solution**: Check that you have set the correct API keys in the `.env` file

#### Server Connection Issues
- **Symptom**: Client cannot connect to server
- **Solution**: Ensure the server is running and the client is configured to connect to the correct URL

#### Data Persistence Issues
- **Symptom**: Data is lost after refreshing or resetting
- **Solution**: The application uses in-memory storage by default. For persistent storage, implement a database solution.

### Support
For additional support or to report issues, please contact the development team.