import React from 'react';
import styled from 'styled-components';
import { FaChartLine, FaArrowUp, FaArrowDown } from 'react-icons/fa';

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

const StockList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const StockItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem;
  border-radius: var(--border-radius-sm);
  background-color: var(--gray-50);
  transition: transform 0.2s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: var(--box-shadow-sm);
  }
`;

const StockInfo = styled.div`
  display: flex;
  flex-direction: column;
`;

const StockName = styled.div`
  font-weight: 500;
  color: var(--gray-900);
`;

const StockSymbol = styled.div`
  font-size: 0.75rem;
  color: var(--gray-600);
`;

const StockPerformance = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
`;

const StockPrice = styled.div`
  font-weight: 600;
  color: var(--gray-900);
`;

const StockChange = styled.div`
  display: flex;
  align-items: center;
  gap: 0.25rem;
  font-size: 0.75rem;
  font-weight: 500;
  color: ${props => props['data-positive'] === 'true' ? 'var(--success-color)' : 'var(--danger-color)'};`;

const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 2rem 1rem;
  text-align: center;
  color: var(--gray-500);
  
  svg {
    font-size: 2.5rem;
    margin-bottom: 1rem;
    opacity: 0.5;
  }
  
  h3 {
    font-size: 1.125rem;
    margin-bottom: 0.5rem;
    color: var(--gray-700);
  }
  
  p {
    max-width: 250px;
    font-size: 0.875rem;
  }
`;

const PortfolioSummary = ({ portfolio }) => {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };
  
  // Sort portfolio by current value (highest first)
  const sortedPortfolio = [...portfolio].sort((a, b) => {
    const valueA = a.currentPrice * a.quantity;
    const valueB = b.currentPrice * b.quantity;
    return valueB - valueA;
  });
  
  // Take only top 5 stocks
  const topStocks = sortedPortfolio.slice(0, 5);
  
  return (
    <SummaryCard>
      <CardHeader>
        <CardTitle>
          <FaChartLine />
          Portfolio Summary
        </CardTitle>
      </CardHeader>
      
      {topStocks.length > 0 ? (
        <StockList>
          {topStocks.map((stock) => {
            const change = stock.currentPrice - stock.purchasePrice;
            const changePercentage = (change / stock.purchasePrice) * 100;
            
            return (
              <StockItem key={stock.symbol}>
                <StockInfo>
                  <StockName>{stock.name}</StockName>
                  <StockSymbol>{stock.symbol}</StockSymbol>
                </StockInfo>
                <StockPerformance>
                  <StockPrice>{formatCurrency(stock.currentPrice)}</StockPrice>
                  <StockChange data-positive={(change >= 0).toString()}>
                    {change >= 0 ? <FaArrowUp /> : <FaArrowDown />}
                    {Math.abs(changePercentage).toFixed(2)}%
                  </StockChange>
                </StockPerformance>
              </StockItem>
            );
          })}
        </StockList>
      ) : (
        <EmptyState>
          <FaChartLine />
          <h3>No stocks yet</h3>
          <p>Add stocks to your portfolio to see them here</p>
        </EmptyState>
      )}
    </SummaryCard>
  );
};

export default PortfolioSummary;