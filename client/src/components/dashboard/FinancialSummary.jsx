import React from 'react';
import styled from 'styled-components';
import { FaArrowUp, FaArrowDown, FaPercentage, FaChartPie } from 'react-icons/fa';

const SummaryCard = styled.div`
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

const SummaryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(1, 1fr);
  gap: 1.25rem;
  
  @media (min-width: 640px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

const SummaryItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const SummaryLabel = styled.div`
  font-size: 0.875rem;
  color: var(--gray-600);
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const SummaryValue = styled.div`
  font-size: 1.5rem;
  font-weight: 600;
  color: ${props => props.color || 'var(--gray-900)'};
`;

const SummaryChange = styled.div`
  display: flex;
  align-items: center;
  gap: 0.25rem;
  font-size: 0.875rem;
  font-weight: 500;
  color: ${props => props['data-positive'] === 'true' ? 'var(--success-color)' : 'var(--danger-color)'};
`;

const FinancialSummary = ({ summary }) => {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };
  
  return (
    <SummaryCard>
      <CardHeader>
        <CardTitle>
          <FaChartPie />
          Financial Summary
        </CardTitle>
      </CardHeader>
      
      <SummaryGrid>
        <SummaryItem>
          <SummaryLabel>
            <FaArrowUp />
            Total Income
          </SummaryLabel>
          <SummaryValue color="var(--success-color)">
            {formatCurrency(summary.totalIncome)}
          </SummaryValue>
        </SummaryItem>
        
        <SummaryItem>
          <SummaryLabel>
            <FaArrowDown />
            Total Expenses
          </SummaryLabel>
          <SummaryValue color="var(--danger-color)">
            {formatCurrency(summary.totalExpenses)}
          </SummaryValue>
        </SummaryItem>
        
        <SummaryItem>
          <SummaryLabel>
            Balance
          </SummaryLabel>
          <SummaryValue>
            {formatCurrency(summary.balance)}
          </SummaryValue>
          <SummaryChange data-positive={(summary.balance > 0).toString()}>
            {summary.balance > 0 ? <FaArrowUp /> : <FaArrowDown />}
            {Math.abs(summary.balance / (summary.totalIncome || 1) * 100).toFixed(1)}% of income
          </SummaryChange>
        </SummaryItem>
        
        <SummaryItem>
          <SummaryLabel>
            <FaPercentage />
            Savings Rate
          </SummaryLabel>
          <SummaryValue>
            {summary.savingsRate}
          </SummaryValue>
          <SummaryChange data-positive={(parseFloat(summary.savingsRate) > 20).toString()}>
            {parseFloat(summary.savingsRate) > 20 ? 'Good savings rate' : 'Try to save more'}
          </SummaryChange>
        </SummaryItem>
      </SummaryGrid>
    </SummaryCard>
  );
};

export default FinancialSummary;