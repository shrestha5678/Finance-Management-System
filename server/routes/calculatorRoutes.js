const express = require('express');
const router = express.Router();

// Tax Calculator
router.post('/tax', (req, res) => {
  try {
    const { income, deductions, regime } = req.body;
    
    // Convert string inputs to numbers
    const numericIncome = Number(income);
    const numericDeductions = Number(deductions);
    
    if (isNaN(numericIncome) || isNaN(numericDeductions)) {
      return res.status(400).json({ message: 'Invalid input: Income and deductions must be numbers' });
    }
    
    // Calculate taxable income
    const taxableIncome = numericIncome - (regime === 'old' ? numericDeductions : 0);
    let tax = 0;
    
    // Calculate tax based on regime
    if (regime === 'old') {
      // Old tax regime calculation (FY 2023-24)
      if (taxableIncome <= 250000) {
        tax = 0;
      } else if (taxableIncome <= 500000) {
        tax = (taxableIncome - 250000) * 0.05;
      } else if (taxableIncome <= 1000000) {
        tax = 12500 + (taxableIncome - 500000) * 0.2;
      } else {
        tax = 112500 + (taxableIncome - 1000000) * 0.3;
      }
    } else {
      // New tax regime calculation (FY 2023-24)
      if (taxableIncome <= 300000) {
        tax = 0;
      } else if (taxableIncome <= 600000) {
        tax = (taxableIncome - 300000) * 0.05;
      } else if (taxableIncome <= 900000) {
        tax = 15000 + (taxableIncome - 600000) * 0.1;
      } else if (taxableIncome <= 1200000) {
        tax = 45000 + (taxableIncome - 900000) * 0.15;
      } else if (taxableIncome <= 1500000) {
        tax = 90000 + (taxableIncome - 1200000) * 0.2;
      } else {
        tax = 150000 + (taxableIncome - 1500000) * 0.3;
      }
    }
    
    // Add cess (4%)
    const cess = tax * 0.04;
    const totalTax = tax + cess;
    
    // Generate slabwise tax breakdown for client display
    const slabwiseTax = [];
    
    res.json({
      taxableIncome,
      incomeTax: tax,
      cess,
      totalTax,
      effectiveTaxRate: (totalTax / numericIncome * 100).toFixed(2) + '%'
    });
  } catch (error) {
    console.error('Error calculating tax:', error);
    res.status(500).json({ message: 'Error calculating tax', error: error.message });
  }
});

// EMI Calculator
router.post('/emi', (req, res) => {
  try {
    const { principal, rate, tenure } = req.body;
    
    // Convert string inputs to numbers
    const numericPrincipal = Number(principal);
    const numericRate = Number(rate);
    const numericTenure = Number(tenure);
    
    if (isNaN(numericPrincipal) || isNaN(numericRate) || isNaN(numericTenure)) {
      return res.status(400).json({ message: 'Invalid input: All values must be numbers' });
    }
    
    if (numericPrincipal <= 0 || numericRate <= 0 || numericTenure <= 0) {
      return res.status(400).json({ message: 'Invalid input: All values must be positive numbers' });
    }
    
    // Convert annual interest rate to monthly and percentage to decimal
    const monthlyRate = (numericRate / 12) / 100;
    
    // For EMI calculator, tenure is already in months
    const tenureMonths = numericTenure;
    
    // Calculate EMI using formula: P * r * (1+r)^n / ((1+r)^n - 1)
    const emi = numericPrincipal * monthlyRate * Math.pow(1 + monthlyRate, tenureMonths) / (Math.pow(1 + monthlyRate, tenureMonths) - 1);
    
    // Calculate total amount and interest
    const totalAmount = emi * tenureMonths;
    const totalInterest = totalAmount - numericPrincipal;
    
    res.json({
      emi: emi.toFixed(2),
      totalInterest: totalInterest.toFixed(2),
      totalAmount: totalAmount.toFixed(2),
      interestToLoanRatio: (totalInterest / numericPrincipal * 100).toFixed(2) + '%'
    });
  } catch (error) {
    console.error('Error calculating EMI:', error);
    res.status(500).json({ message: 'Error calculating EMI', error: error.message });
  }
});

// Home Loan Calculator
router.post('/home-loan', (req, res) => {
  try {
    const { propertyValue, downPayment, loanAmount, rate, tenure } = req.body;
    
    // Convert string inputs to numbers
    const numericPropertyValue = Number(propertyValue);
    const numericDownPayment = Number(downPayment) || 0;
    const numericLoanAmount = Number(loanAmount) || 0;
    const numericRate = Number(rate);
    const numericTenure = Number(tenure);
    
    if (isNaN(numericPropertyValue) || isNaN(numericDownPayment) || isNaN(numericRate) || isNaN(numericTenure)) {
      return res.status(400).json({ message: 'Invalid input: All values must be numbers' });
    }
    
    if (numericRate <= 0 || numericTenure <= 0) {
      return res.status(400).json({ message: 'Invalid input: Rate and tenure must be positive numbers' });
    }
    
    // Calculate loan amount if not provided
    const calculatedLoanAmount = numericLoanAmount || (numericPropertyValue - numericDownPayment);
    
    if (calculatedLoanAmount <= 0) {
      return res.status(400).json({ message: 'Invalid input: Loan amount must be positive' });
    }
    
    // Convert annual interest rate to monthly and percentage to decimal
    const monthlyRate = (numericRate / 12) / 100;
    const tenureMonths = numericTenure * 12;
    
    // Calculate EMI
    const emi = calculatedLoanAmount * monthlyRate * Math.pow(1 + monthlyRate, tenureMonths) / (Math.pow(1 + monthlyRate, tenureMonths) - 1);
    
    // Calculate total amount and interest
    const totalAmount = emi * tenureMonths;
    const totalInterest = totalAmount - calculatedLoanAmount;
    
    // Calculate year-by-year amortization schedule
    const yearlySchedule = [];
    let remainingPrincipal = calculatedLoanAmount;
    let yearlyPrincipal = 0;
    let yearlyInterest = 0;
    
    for (let month = 1; month <= tenureMonths; month++) {
      const interestForMonth = remainingPrincipal * monthlyRate;
      const principalForMonth = emi - interestForMonth;
      
      remainingPrincipal -= principalForMonth;
      yearlyPrincipal += principalForMonth;
      yearlyInterest += interestForMonth;
      
      if (month % 12 === 0 || month === tenureMonths) {
        yearlySchedule.push({
          year: Math.ceil(month / 12),
          principalPaid: yearlyPrincipal.toFixed(2),
          interestPaid: yearlyInterest.toFixed(2),
          remainingPrincipal: remainingPrincipal > 0 ? remainingPrincipal.toFixed(2) : 0
        });
        
        yearlyPrincipal = 0;
        yearlyInterest = 0;
      }
    }
    
    res.json({
      loanAmount: calculatedLoanAmount,
      emi: emi.toFixed(2),
      totalInterest: totalInterest.toFixed(2),
      totalAmount: totalAmount.toFixed(2),
      yearlySchedule
    });
  } catch (error) {
    console.error('Error calculating home loan:', error);
    res.status(500).json({ message: 'Error calculating home loan', error: error.message });
  }
});

// SIP Calculator
router.post('/sip', (req, res) => {
  try {
    const { amount, rate, tenure } = req.body;
    
    // Convert string inputs to numbers
    const numericAmount = Number(amount);
    const numericRate = Number(rate);
    const numericTenure = Number(tenure);
    
    if (isNaN(numericAmount) || isNaN(numericRate) || isNaN(numericTenure)) {
      return res.status(400).json({ message: 'Invalid input: All values must be numbers' });
    }
    
    if (numericAmount <= 0 || numericRate <= 0 || numericTenure <= 0) {
      return res.status(400).json({ message: 'Invalid input: All values must be positive numbers' });
    }
    
    // Convert annual interest rate to monthly and percentage to decimal
    const monthlyRate = (numericRate / 12) / 100;
    const tenureMonths = numericTenure * 12;
    
    // Calculate future value using SIP formula: P * ((1 + r)^n - 1) / r * (1 + r)
    const futureValue = numericAmount * ((Math.pow(1 + monthlyRate, tenureMonths) - 1) / monthlyRate) * (1 + monthlyRate);
    
    // Calculate invested amount
    const investedAmount = numericAmount * tenureMonths;
    
    // Calculate wealth gained
    const wealthGained = futureValue - investedAmount;
    
    // Calculate year-by-year growth
    const yearlyGrowth = [];
    let runningValue = 0;
    
    for (let year = 1; year <= numericTenure; year++) {
      const monthsCompleted = year * 12;
      const valueAtThisPoint = numericAmount * ((Math.pow(1 + monthlyRate, monthsCompleted) - 1) / monthlyRate) * (1 + monthlyRate);
      const investedAtThisPoint = numericAmount * monthsCompleted;
      
      yearlyGrowth.push({
        year,
        investedAmount: investedAtThisPoint.toFixed(2),
        estimatedReturns: (valueAtThisPoint - investedAtThisPoint).toFixed(2),
        totalValue: valueAtThisPoint.toFixed(2)
      });
      
      runningValue = valueAtThisPoint;
    }
    
    res.json({
      investedAmount: investedAmount.toFixed(2),
      estimatedReturns: wealthGained.toFixed(2),
      totalValue: futureValue.toFixed(2),
      yearlyGrowth
    });
  } catch (error) {
    console.error('Error calculating SIP:', error);
    res.status(500).json({ message: 'Error calculating SIP', error: error.message });
  }
});

module.exports = router;