import React from 'react';
import styled from 'styled-components';
import { FaArrowUp, FaArrowDown, FaHistory } from 'react-icons/fa';

const TransactionsCard = styled.div`
  background-color: white;
  border-radius: var(--border-radius);
  box-shadow: var(--box-shadow);
  padding: 1.5rem;
  margin-bottom: 1.5rem;
`;

const CardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid var(--gray-200);
`;

const CardTitle = styled.h2`
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--gray-900);
  margin: 0;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const TransactionsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  max-height: 400px;
  overflow-y: auto;
`;

const TransactionItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  border-radius: var(--border-radius-sm);
  background-color: var(--gray-50);
  transition: transform 0.2s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: var(--box-shadow-sm);
  }
`;

const TransactionInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const IconContainer = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: ${props => props['data-type'] === 'income' ? 'var(--success-color-light)' : 'var(--danger-color-light)'};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${props => props['data-type'] === 'income' ? 'var(--success-color)' : 'var(--danger-color)'};`;

const TransactionDetails = styled.div`
  display: flex;
  flex-direction: column;
`;

const TransactionTitle = styled.div`
  font-weight: 500;
  color: var(--gray-900);
`;

const TransactionMeta = styled.div`
  font-size: 0.75rem;
  color: var(--gray-600);
  display: flex;
  gap: 0.5rem;
`;

const TransactionAmount = styled.div`
  font-weight: 600;
  color: ${props => props['data-type'] === 'income' ? 'var(--success-color)' : 'var(--danger-color)'};`;

const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 3rem 1rem;
  text-align: center;
  color: var(--gray-500);
  
  svg {
    font-size: 3rem;
    margin-bottom: 1rem;
    opacity: 0.5;
  }
  
  h3 {
    font-size: 1.25rem;
    margin-bottom: 0.5rem;
    color: var(--gray-700);
  }
  
  p {
    max-width: 300px;
  }
`;

const RecentTransactions = ({ income, expenses }) => {
  // Combine income and expenses into a single array of transactions
  const transactions = [
    ...income.map(item => ({
      ...item,
      type: 'income',
      title: item.source,
      date: new Date(item.date)
    })),
    ...expenses.map(item => ({
      ...item,
      type: 'expense',
      title: item.category,
      date: new Date(item.date)
    }))
  ];
  
  // Sort transactions by date (newest first)
  transactions.sort((a, b) => b.date - a.date);
  
  // Take only the 10 most recent transactions
  const recentTransactions = transactions.slice(0, 10);
  
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };
  
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };
  
  return (
    <TransactionsCard>
      <CardHeader>
        <CardTitle>
          <FaHistory />
          Recent Transactions
        </CardTitle>
      </CardHeader>
      
      {recentTransactions.length > 0 ? (
        <TransactionsList>
          {recentTransactions.map((transaction) => (
            <TransactionItem key={`${transaction.type}-${transaction.id}`}>
              <TransactionInfo>
                <IconContainer data-type={transaction.type}>
                  {transaction.type === 'income' ? <FaArrowUp /> : <FaArrowDown />}
                </IconContainer>
                <TransactionDetails>
                  <TransactionTitle>{transaction.title}</TransactionTitle>
                  <TransactionMeta>
                    <span>{formatDate(transaction.date)}</span>
                    {transaction.description && (
                      <span>• {transaction.description}</span>
                    )}
                  </TransactionMeta>
                </TransactionDetails>
              </TransactionInfo>
              <TransactionAmount data-type={transaction.type}>
                {transaction.type === 'income' ? '+' : '-'} {formatCurrency(transaction.amount)}
              </TransactionAmount>
            </TransactionItem>
          ))}
        </TransactionsList>
      ) : (
        <EmptyState>
          <FaHistory />
          <h3>No transactions yet</h3>
          <p>Add income and expenses to see your recent transactions here</p>
        </EmptyState>
      )}
    </TransactionsCard>
  );
};

export default RecentTransactions;