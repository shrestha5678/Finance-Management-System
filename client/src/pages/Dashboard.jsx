import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { FaWallet, FaChartPie, FaMoneyBillWave, FaPlus, FaTrash } from 'react-icons/fa';
import axios from 'axios';

// Components
import IncomeForm from '../components/dashboard/IncomeForm';
import ExpenseForm from '../components/dashboard/ExpenseForm';
import FinancialSummary from '../components/dashboard/FinancialSummary';
import ExpenseChart from '../components/dashboard/ExpenseChart';
import BudgetProgress from '../components/dashboard/BudgetProgress';
import RecentTransactions from '../components/dashboard/RecentTransactions';

const DashboardContainer = styled.div`
  padding: 1rem 0;
`;

const DashboardHeader = styled.div`
  margin-bottom: 2rem;
`;

const DashboardTitle = styled.h1`
  font-size: 1.75rem;
  font-weight: 700;
  color: var(--gray-900);
  margin-bottom: 0.5rem;
`;

const DashboardSubtitle = styled.p`
  color: var(--gray-600);
  margin-bottom: 1.5rem;
`;

const DashboardStats = styled.div`
  display: grid;
  grid-template-columns: repeat(1, 1fr);
  gap: 1rem;
  margin-bottom: 2rem;
  
  @media (min-width: 640px) {
    grid-template-columns: repeat(2, 1fr);
  }
  
  @media (min-width: 1024px) {
    grid-template-columns: repeat(4, 1fr);
  }
`;

const StatCard = styled.div`
  background-color: white;
  border-radius: var(--border-radius);
  box-shadow: var(--box-shadow);
  padding: 1.25rem;
  display: flex;
  align-items: center;
  transition: transform 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
  }
`;

const StatIconContainer = styled.div`
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background-color: ${props => props['data-background'] || 'var(--primary-light)'};
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 1rem;
  color: white;
  font-size: 1.5rem;
`;

const StatContent = styled.div`
  flex: 1;
`;

const StatValue = styled.div`
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--gray-900);
  margin-bottom: 0.25rem;
`;

const StatLabel = styled.div`
  font-size: 0.875rem;
  color: var(--gray-600);
`;

const DashboardGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
  
  @media (min-width: 1024px) {
    grid-template-columns: 2fr 1fr;
  }
`;

const DashboardMain = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const DashboardSidebar = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 1.5rem;
`;

const ActionButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.25rem;
  background-color: ${props => props['data-primary'] === 'true' ? 'var(--primary-color)' : 'white'};
  color: ${props => props['data-primary'] === 'true' ? 'white' : 'var(--gray-700)'};
  border: 1px solid ${props => props['data-primary'] === 'true' ? 'var(--primary-color)' : 'var(--gray-300)'};
  border-radius: var(--border-radius);
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    background-color: ${props => props['data-primary'] === 'true' ? 'var(--primary-dark)' : 'var(--gray-100)'};
    transform: translateY(-2px);
  }
`;

const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

const ModalContent = styled.div`
  background-color: white;
  border-radius: var(--border-radius);
  box-shadow: var(--box-shadow);
  padding: 2rem;
  width: 90%;
  max-width: 500px;
  max-height: 90vh;
  overflow-y: auto;
`;

const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
`;

const ModalTitle = styled.h2`
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--gray-900);
  margin: 0;
`;

const ModalCloseButton = styled.button`
  background: none;
  border: none;
  color: var(--gray-500);
  font-size: 1.25rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.25rem;
  transition: color 0.3s ease;
  
  &:hover {
    color: var(--gray-700);
  }
`;

const Dashboard = () => {
  const [financialData, setFinancialData] = useState({
    income: [],
    expenses: [],
    budget: { total: 0, categories: {} }
  });
  
  const [summary, setSummary] = useState({
    totalIncome: 0,
    totalExpenses: 0,
    balance: 0,
    savingsRate: '0%',
    expensesByCategory: {}
  });
  
  const [showIncomeModal, setShowIncomeModal] = useState(false);
  const [showExpenseModal, setShowExpenseModal] = useState(false);

  // State for budget update success/error messages
  const [budgetMessage, setBudgetMessage] = useState('');
  const [budgetMessageType, setBudgetMessageType] = useState(''); // 'success' or 'error'
  
  const handleUpdateBudget = async (newBudget) => {
    try {
      const response = await axios.post('/api/finance/budget', { total: newBudget });
      setFinancialData(prev => ({
        ...prev,
        budget: response.data
      }));
      // Refresh summary to update budget utilization
      const summaryResponse = await axios.get('/api/finance/summary');
      setSummary(summaryResponse.data);
      setBudgetMessage('Budget updated successfully!');
      setBudgetMessageType('success');
    } catch (error) {
      console.error('Error updating budget:', error);
      setBudgetMessage('Failed to update budget. Please try again.');
      setBudgetMessageType('error');
    }
  };

  useEffect(() => {
    // Fetch financial data
    const fetchData = async () => {
      try {
        const response = await axios.get('/api/finance');
        setFinancialData(response.data);
        
        // Fetch summary
        const summaryResponse = await axios.get('/api/finance/summary');
        setSummary(summaryResponse.data);

        // Set initial budget message if budget is 0
        if (response.data.budget.total === 0) {
          setBudgetMessage('Set your monthly budget to track your spending!');
          setBudgetMessageType('info');
        }
      } catch (error) {
        console.error('Error fetching financial data:', error);
        // Use empty data for initial load - no mock data
        const mockData = {
          income: [], // No default income - only user can add income
          expenses: [], // No default expenses - only user can add expenses
          budget: {
            total: 0, // Start with zero budget
            categories: {}
          }
        };
        
        setFinancialData(mockData);
        
        // Set all summary values to zero for initial load
        setSummary({
          totalIncome: 0,
          totalExpenses: 0,
          balance: 0,
          savingsRate: '0%',
          expensesByCategory: {},
          budgetUtilization: '0%'
        });
      }
    };
    
    fetchData();
  }, []);
  
  const handleResetDashboard = async () => {
    try {
      // Call the server reset endpoint
      const response = await axios.post('/api/finance/reset');
      
      // Update state with reset data
      setFinancialData(response.data.data);
      
      // Reset summary
      setSummary({
        totalIncome: 0,
        totalExpenses: 0,
        balance: 0,
        savingsRate: '0%',
        expensesByCategory: {},
        budgetUtilization: '0%'
      });
    } catch (error) {
      console.error('Error resetting dashboard:', error);
      
      // Fallback to client-side reset if server call fails
      setFinancialData({
        income: [],
        expenses: [],
        budget: { total: 0, categories: {} }
      });
      
      setSummary({
        totalIncome: 0,
        totalExpenses: 0,
        balance: 0,
        savingsRate: '0%',
        expensesByCategory: {},
        budgetUtilization: '0%'
      });
    }
  };
  
  const handleAddIncome = async (incomeData) => {
    try {
      const response = await axios.post('/api/finance/income', incomeData);
      
      // Update state with new income
      setFinancialData(prev => ({
        ...prev,
        income: [...prev.income, response.data]
      }));
      
      // Refresh summary
      const summaryResponse = await axios.get('/api/finance/summary');
      setSummary(summaryResponse.data);
      
      setShowIncomeModal(false);
    } catch (error) {
      console.error('Error adding income:', error);
      // For demo, just update the state directly
      const newIncome = {
        id: Date.now().toString(),
        ...incomeData,
        amount: parseFloat(incomeData.amount)
      };
      
      setFinancialData(prev => ({
        ...prev,
        income: [...prev.income, newIncome]
      }));
      
      // Update summary
      const newTotalIncome = summary.totalIncome + newIncome.amount;
      const newBalance = newTotalIncome - summary.totalExpenses;
      
      setSummary(prev => ({
        ...prev,
        totalIncome: newTotalIncome,
        balance: newBalance,
        savingsRate: newTotalIncome > 0 ? ((newTotalIncome - prev.totalExpenses) / newTotalIncome * 100).toFixed(2) + '%' : '0%'
      }));
      
      setShowIncomeModal(false);
    }
  };
  
  const handleAddExpense = async (expenseData) => {
    try {
      const response = await axios.post('/api/finance/expenses', expenseData);
      
      // Update state with new expense
      setFinancialData(prev => ({
        ...prev,
        expenses: [...prev.expenses, response.data]
      }));
      
      // Refresh summary
      const summaryResponse = await axios.get('/api/finance/summary');
      setSummary(summaryResponse.data);
      
      setShowExpenseModal(false);
    } catch (error) {
      console.error('Error adding expense:', error);
      // For demo, just update the state directly
      const newExpense = {
        id: Date.now().toString(),
        ...expenseData,
        amount: parseFloat(expenseData.amount)
      };
      
      setFinancialData(prev => ({
        ...prev,
        expenses: [...prev.expenses, newExpense]
      }));
      
      // Refresh summary
      const summaryResponse = await axios.get('/api/finance/summary');
      setSummary(summaryResponse.data);
      
      setShowExpenseModal(false);
    }
  };
  
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };
  
  return (
    <DashboardContainer>
      <DashboardHeader>
        <DashboardTitle>Financial Dashboard</DashboardTitle>
        <DashboardSubtitle>Track your finances, investments, and budget in one place</DashboardSubtitle>
        
        <ActionButtons>
          <ActionButton data-primary="true" onClick={() => setShowIncomeModal(true)}>
            <FaPlus />
            Add Income
          </ActionButton>
          <ActionButton onClick={() => setShowExpenseModal(true)}>
            <FaPlus />
            Add Expense
          </ActionButton>
          <ActionButton onClick={handleResetDashboard} style={{ backgroundColor: 'var(--danger-color)', color: 'white', border: 'none' }}>
            <FaTrash />
            Reset Dashboard
          </ActionButton>
        </ActionButtons>
      </DashboardHeader>
      
      <DashboardStats>
        <StatCard>
          <StatIconContainer data-background="var(--primary-light)">
            <FaWallet />
          </StatIconContainer>
          <StatContent>
            <StatValue>{formatCurrency(summary.totalIncome)}</StatValue>
            <StatLabel>Total Income</StatLabel>
          </StatContent>
        </StatCard>
        
        <StatCard>
          <StatIconContainer data-background="var(--danger-color)">
            <FaMoneyBillWave />
          </StatIconContainer>
          <StatContent>
            <StatValue>{formatCurrency(summary.totalExpenses)}</StatValue>
            <StatLabel>Total Expenses</StatLabel>
          </StatContent>
        </StatCard>
        
        <StatCard>
          <StatIconContainer data-background="var(--success-color)">
            <FaChartPie />
          </StatIconContainer>
          <StatContent>
            <StatValue>{formatCurrency(summary.balance)}</StatValue>
            <StatLabel>Balance</StatLabel>
          </StatContent>
        </StatCard>
      </DashboardStats>
      
      <DashboardGrid>
        <DashboardMain>
          <FinancialSummary summary={summary} />
          <ExpenseChart expenses={financialData.expenses} />
          <RecentTransactions 
            income={financialData.income} 
            expenses={financialData.expenses} 
          />
        </DashboardMain>
        
        <DashboardSidebar>
          <BudgetProgress 
            budget={financialData.budget.total} 
            expenses={financialData.expenses} 
            onUpdateBudget={handleUpdateBudget} 
            budgetMessage={budgetMessage}
            budgetMessageType={budgetMessageType}
          />
        </DashboardSidebar>
      </DashboardGrid>
      
      {/* Income Modal */}
      {showIncomeModal && (
        <ModalOverlay>
          <ModalContent>
            <ModalHeader>
              <ModalTitle>Add Income</ModalTitle>
              <ModalCloseButton onClick={() => setShowIncomeModal(false)}>
                ×
              </ModalCloseButton>
            </ModalHeader>
            <IncomeForm onSubmit={handleAddIncome} onCancel={() => setShowIncomeModal(false)} />
          </ModalContent>
        </ModalOverlay>
      )}
      
      {/* Expense Modal */}
      {showExpenseModal && (
        <ModalOverlay>
          <ModalContent>
            <ModalHeader>
              <ModalTitle>Add Expense</ModalTitle>
              <ModalCloseButton onClick={() => setShowExpenseModal(false)}>
                ×
              </ModalCloseButton>
            </ModalHeader>
            <ExpenseForm onSubmit={handleAddExpense} onCancel={() => setShowExpenseModal(false)} />
          </ModalContent>
        </ModalOverlay>
      )}
    </DashboardContainer>
  );
};

export default Dashboard;