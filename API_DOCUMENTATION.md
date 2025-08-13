# Finance Manager API Documentation

## Overview

This document provides detailed information about the Finance Manager API endpoints, their functionality, request/response formats, and usage examples.

## Base URL

```
http://localhost:5000
```

## Authentication

Currently, the API does not require authentication. This is suitable for local development but should be enhanced with proper authentication for production use.

## API Endpoints

### Finance API

Base path: `/api/finance`

#### Get All Financial Data

```
GET /api/finance
```

**Description**: Retrieves all financial data including income, expenses, budget, and portfolio.

**Response**:

```json
{
  "income": [
    {
      "id": "string",
      "amount": number,
      "source": "string",
      "date": "string",
      "description": "string"
    }
  ],
  "expenses": [
    {
      "id": "string",
      "amount": number,
      "category": "string",
      "date": "string",
      "description": "string"
    }
  ],
  "budget": {
    "total": number,
    "categories": {
      "category1": number,
      "category2": number
    }
  },
  "portfolio": [
    {
      "id": "string",
      "symbol": "string",
      "name": "string",
      "purchasePrice": number,
      "currentPrice": number,
      "quantity": number,
      "purchaseDate": "string"
    }
  ]
}
```

#### Add Income

```
POST /api/finance/income
```

**Description**: Adds a new income entry.

**Request Body**:

```json
{
  "amount": number,
  "source": "string",
  "date": "string",
  "description": "string"
}
```

**Response**:

```json
{
  "id": "string",
  "amount": number,
  "source": "string",
  "date": "string",
  "description": "string"
}
```

#### Add Expense

```
POST /api/finance/expenses
```

**Description**: Adds a new expense entry.

**Request Body**:

```json
{
  "amount": number,
  "category": "string",
  "date": "string",
  "description": "string"
}
```

**Response**:

```json
{
  "id": "string",
  "amount": number,
  "category": "string",
  "date": "string",
  "description": "string"
}
```

#### Set Budget

```
POST /api/finance/budget
```

**Description**: Sets the total budget and category allocations.

**Request Body**:

```json
{
  "total": number,
  "categories": {
    "category1": number,
    "category2": number
  }
}
```

**Response**:

```json
{
  "total": number,
  "categories": {
    "category1": number,
    "category2": number
  }
}
```

#### Add Stock to Portfolio

```
POST /api/finance/portfolio
```

**Description**: Adds a new stock to the portfolio.

**Request Body**:

```json
{
  "symbol": "string",
  "name": "string",
  "purchasePrice": number,
  "currentPrice": number,
  "quantity": number,
  "purchaseDate": "string"
}
```

**Response**:

```json
{
  "id": "string",
  "symbol": "string",
  "name": "string",
  "purchasePrice": number,
  "currentPrice": number,
  "quantity": number,
  "purchaseDate": "string",
  "profit": number,
  "profitPercentage": number
}
```

#### Update Stock in Portfolio

```
PUT /api/finance/portfolio/:id
```

**Description**: Updates a stock's current price and calculates profit.

**URL Parameters**:
- `id`: ID of the stock to update

**Request Body**:

```json
{
  "currentPrice": number
}
```

**Response**:

```json
{
  "id": "string",
  "symbol": "string",
  "name": "string",
  "purchasePrice": number,
  "currentPrice": number,
  "quantity": number,
  "purchaseDate": "string",
  "profit": number,
  "profitPercentage": number
}
```

#### Delete Income

```
DELETE /api/finance/income/:id
```

**Description**: Deletes an income entry.

**URL Parameters**:
- `id`: ID of the income entry to delete

**Response**:

```json
{
  "message": "Income deleted successfully"
}
```

#### Delete Expense

```
DELETE /api/finance/expenses/:id
```

**Description**: Deletes an expense entry.

**URL Parameters**:
- `id`: ID of the expense entry to delete

**Response**:

```json
{
  "message": "Expense deleted successfully"
}
```

#### Delete Stock from Portfolio

```
DELETE /api/finance/portfolio/:id
```

**Description**: Deletes a stock from the portfolio.

**URL Parameters**:
- `id`: ID of the stock to delete

**Response**:

```json
{
  "message": "Stock deleted from portfolio successfully"
}
```

#### Get Financial Summary

```
GET /api/finance/summary
```

**Description**: Calculates and returns financial summary including total income, total expenses, balance, expenses by category, and portfolio value.

**Response**:

```json
{
  "totalIncome": number,
  "totalExpenses": number,
  "balance": number,
  "expensesByCategory": {
    "category1": number,
    "category2": number
  },
  "portfolioValue": number
}
```

#### Reset Financial Data

```
POST /api/finance/reset
```

**Description**: Resets all financial data (income, expenses, budget, portfolio).

**Response**:

```json
{
  "message": "Financial data reset successfully"
}
```

### Stock API

Base path: `/api/stocks`

#### Get Stock Data

```
GET /api/stocks/:symbol
```

**Description**: Retrieves stock data for a given symbol using the Alpha Vantage API.

**URL Parameters**:
- `symbol`: Stock symbol (e.g., RELIANCE, TCS)

**Response**:

```json
{
  "symbol": "string",
  "name": "string",
  "price": number,
  "change": number,
  "changePercent": number,
  "open": number,
  "high": number,
  "low": number,
  "volume": number,
  "marketCap": number,
  "peRatio": number,
  "dividend": number,
  "eps": number,
  "week52High": number,
  "week52Low": number
}
```

#### Search Stocks

```
GET /api/stocks/search/:query
```

**Description**: Searches for stocks by name or symbol using the Alpha Vantage API.

**URL Parameters**:
- `query`: Search query (company name or symbol)

**Response**:

```json
[
  {
    "symbol": "string",
    "name": "string",
    "type": "string",
    "region": "string",
    "marketOpen": "string",
    "marketClose": "string",
    "timezone": "string",
    "currency": "string",
    "matchScore": "string"
  }
]
```

### Calculator API

Base path: `/api/calculators`

#### Calculate Income Tax

```
POST /api/calculators/tax
```

**Description**: Calculates income tax based on provided income, deductions, and tax regime.

**Request Body**:

```json
{
  "income": number,
  "deductions": number,
  "regime": "old" | "new"
}
```

**Response**:

```json
{
  "taxableIncome": number,
  "incomeTax": number,
  "cess": number,
  "totalTax": number,
  "effectiveTaxRate": number
}
```

#### Calculate EMI

```
POST /api/calculators/emi
```

**Description**: Calculates Equated Monthly Installment (EMI) based on principal, interest rate, and tenure.

**Request Body**:

```json
{
  "principal": number,
  "rate": number,
  "tenure": number
}
```

**Response**:

```json
{
  "emi": number,
  "totalInterest": number,
  "totalAmount": number,
  "amortizationSchedule": [
    {
      "month": number,
      "emi": number,
      "principal": number,
      "interest": number,
      "balance": number
    }
  ]
}
```

### AI Advisor API

Base path: `/api/ai`

#### Get Financial Advice

```
POST /api/ai/advice
```

**Description**: Gets AI-powered financial advice based on the provided query.

**Request Body**:

```json
{
  "query": "string"
}
```

**Response**:

```json
{
  "advice": "string"
}
```

## Error Handling

The API returns appropriate HTTP status codes along with error messages in case of failures:

```json
{
  "error": "Error message"
}
```

Common error codes:

- `400 Bad Request`: Invalid input parameters
- `404 Not Found`: Resource not found
- `500 Internal Server Error`: Server-side error

## Rate Limiting

Currently, there are no rate limits implemented for the API. However, the external APIs used (Alpha Vantage, OpenAI) have their own rate limits which may affect the functionality.

## Data Persistence

In the current implementation, all data is stored in memory and will be lost when the server restarts. For production use, a proper database should be implemented.

## API Key Requirements

The following external APIs require API keys:

1. **Alpha Vantage API**: Used for stock data
   - Set in the `.env` file as `ALPHA_VANTAGE_API_KEY`

2. **OpenAI API**: Used for AI Advisor
   - Set in the `.env` file as `OPENAI_API_KEY`

## Example Usage

### Adding Income (cURL)

```bash
curl -X POST http://localhost:5000/api/finance/income \
  -H "Content-Type: application/json" \
  -d '{
    "amount": 50000,
    "source": "Salary",
    "date": "2023-06-01",
    "description": "Monthly salary"
  }'
```

### Getting Stock Data (JavaScript)

```javascript
async function getStockData(symbol) {
  try {
    const response = await fetch(`http://localhost:5000/api/stocks/${symbol}`);
    const data = await response.json();
    console.log(data);
    return data;
  } catch (error) {
    console.error('Error fetching stock data:', error);
  }
}

getStockData('RELIANCE');
```

### Calculating EMI (Python)

```python
import requests
import json

url = "http://localhost:5000/api/calculators/emi"

payload = {
    "principal": 1000000,
    "rate": 8.5,
    "tenure": 60
}

response = requests.post(url, json=payload)
data = response.json()

print(f"Monthly EMI: ₹{data['emi']}")
print(f"Total Interest: ₹{data['totalInterest']}")
print(f"Total Amount: ₹{data['totalAmount']}")
```

## Conclusion

This API documentation provides a comprehensive guide to the Finance Manager API. For any questions or issues, please contact the development team.