const express = require('express');
const router = express.Router();

// Since we're not using a database, we'll use in-memory storage with empty initial data
let finances = {
  income: [], // No default income - only user can add income
  expenses: [], // No default expenses - only user can add expenses
  budget: {
    total: 0, // Start with zero budget
    categories: {}
  },
  portfolio: [] // Empty portfolio
};

// Function to reset finances to initial empty state
const resetFinances = () => {
  finances = {
    income: [],
    expenses: [],
    budget: {
      total: 0,
      categories: {}
    },
    portfolio: []
  };
  return finances;
};

// Get all financial data
router.get('/', (req, res) => {
  try {
    res.json(finances);
  } catch (error) {
    console.error('Error fetching finances:', error);
    res.status(500).json({ message: 'Error fetching finances', error: error.message });
  }
});

// Add income
router.post('/income', (req, res) => {
  try {
    const { amount, source, date, description } = req.body;
    
    const newIncome = {
      id: Date.now().toString(),
      amount: parseFloat(amount),
      source,
      date: date || new Date().toISOString(),
      description
    };
    
    finances.income.push(newIncome);
    res.status(201).json(newIncome);
  } catch (error) {
    console.error('Error adding income:', error);
    res.status(500).json({ message: 'Error adding income', error: error.message });
  }
});

// Add expense
router.post('/expenses', (req, res) => {
  try {
    const { amount, category, date, description } = req.body;
    
    const newExpense = {
      id: Date.now().toString(),
      amount: parseFloat(amount),
      category,
      date: date || new Date().toISOString(),
      description
    };
    
    finances.expenses.push(newExpense);
    res.status(201).json(newExpense);
  } catch (error) {
    console.error('Error adding expense:', error);
    res.status(500).json({ message: 'Error adding expense', error: error.message });
  }
});

// Set budget
router.post('/budget', (req, res) => {
  try {
    const { total, categories } = req.body;
    
    finances.budget = {
      total: parseFloat(total),
      categories: categories || {}
    };
    
    res.json(finances.budget);
  } catch (error) {
    console.error('Error setting budget:', error);
    res.status(500).json({ message: 'Error setting budget', error: error.message });
  }
});

// Add stock to portfolio
router.post('/portfolio', (req, res) => {
  try {
    const { symbol, name, quantity, buyPrice, buyDate } = req.body;
    
    const newStock = {
      id: Date.now().toString(),
      symbol,
      name,
      quantity: parseInt(quantity),
      buyPrice: parseFloat(buyPrice),
      buyDate: buyDate || new Date().toISOString(),
      currentPrice: null,
      profit: null
    };
    
    finances.portfolio.push(newStock);
    res.status(201).json(newStock);
  } catch (error) {
    console.error('Error adding stock to portfolio:', error);
    res.status(500).json({ message: 'Error adding stock to portfolio', error: error.message });
  }
});

// Update stock in portfolio
router.put('/portfolio/:id', (req, res) => {
  try {
    const { id } = req.params;
    const { currentPrice } = req.body;
    
    const stockIndex = finances.portfolio.findIndex(stock => stock.id === id);
    
    if (stockIndex === -1) {
      return res.status(404).json({ message: 'Stock not found in portfolio' });
    }
    
    finances.portfolio[stockIndex].currentPrice = parseFloat(currentPrice);
    finances.portfolio[stockIndex].profit = 
      (finances.portfolio[stockIndex].currentPrice - finances.portfolio[stockIndex].buyPrice) * 
      finances.portfolio[stockIndex].quantity;
    
    res.json(finances.portfolio[stockIndex]);
  } catch (error) {
    console.error('Error updating stock in portfolio:', error);
    res.status(500).json({ message: 'Error updating stock in portfolio', error: error.message });
  }
});

// Delete income
router.delete('/income/:id', (req, res) => {
  try {
    const { id } = req.params;
    finances.income = finances.income.filter(income => income.id !== id);
    res.json({ message: 'Income deleted successfully' });
  } catch (error) {
    console.error('Error deleting income:', error);
    res.status(500).json({ message: 'Error deleting income', error: error.message });
  }
});

// Delete expense
router.delete('/expenses/:id', (req, res) => {
  try {
    const { id } = req.params;
    finances.expenses = finances.expenses.filter(expense => expense.id !== id);
    res.json({ message: 'Expense deleted successfully' });
  } catch (error) {
    console.error('Error deleting expense:', error);
    res.status(500).json({ message: 'Error deleting expense', error: error.message });
  }
});

// Delete stock from portfolio
router.delete('/portfolio/:id', (req, res) => {
  try {
    const { id } = req.params;
    finances.portfolio = finances.portfolio.filter(stock => stock.id !== id);
    res.json({ message: 'Stock deleted from portfolio successfully' });
  } catch (error) {
    console.error('Error deleting stock from portfolio:', error);
    res.status(500).json({ message: 'Error deleting stock from portfolio', error: error.message });
  }
});

// Get financial summary
router.get('/summary', (req, res) => {
  try {
    const totalIncome = finances.income.reduce((sum, income) => sum + income.amount, 0);
    const totalExpenses = finances.expenses.reduce((sum, expense) => sum + expense.amount, 0);
    const balance = totalIncome - totalExpenses;
    
    // Calculate expense by category
    const expensesByCategory = {};
    finances.expenses.forEach(expense => {
      if (!expensesByCategory[expense.category]) {
        expensesByCategory[expense.category] = 0;
      }
      expensesByCategory[expense.category] += expense.amount;
    });
    
    // Calculate portfolio value
    const portfolioValue = finances.portfolio.reduce((sum, stock) => {
      const currentValue = stock.currentPrice ? stock.currentPrice * stock.quantity : stock.buyPrice * stock.quantity;
      return sum + currentValue;
    }, 0);
    
    res.json({
      totalIncome,
      totalExpenses,
      balance,
      savingsRate: totalIncome > 0 ? ((totalIncome - totalExpenses) / totalIncome * 100).toFixed(2) + '%' : '0%',
      expensesByCategory,
      portfolioValue,
      budgetUtilization: finances.budget.total > 0 ? (totalExpenses / finances.budget.total * 100).toFixed(2) + '%' : 'No budget set'
    });
  } catch (error) {
    console.error('Error generating financial summary:', error);
    res.status(500).json({ message: 'Error generating financial summary', error: error.message });
  }
});

// Reset all financial data
router.post('/reset', (req, res) => {
  try {
    const resetData = resetFinances();
    res.json({ 
      message: 'All financial data has been reset successfully',
      data: resetData
    });
  } catch (error) {
    console.error('Error resetting financial data:', error);
    res.status(500).json({ message: 'Error resetting financial data', error: error.message });
  }
});

module.exports = router;