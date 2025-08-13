import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { FaSearch, FaChartLine, FaRobot, FaInfoCircle, FaArrowUp, FaArrowDown } from 'react-icons/fa';
import axios from 'axios';

const PageContainer = styled.div`
  padding: 2rem;
`;

const PageHeader = styled.div`
  margin-bottom: 2rem;
`;

const PageTitle = styled.h1`
  font-size: 2rem;
  font-weight: 700;
  color: var(--gray-900);
  margin-bottom: 0.5rem;
`;

const PageDescription = styled.p`
  color: var(--gray-600);
  max-width: 800px;
`;

const SearchContainer = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
  max-width: 800px;
`;

const SearchInput = styled.input`
  flex: 1;
  padding: 0.75rem 1rem;
  border: 1px solid var(--gray-300);
  border-radius: var(--border-radius);
  font-size: 1rem;
  
  &:focus {
    outline: none;
    border-color: var(--primary-color);
    box-shadow: 0 0 0 2px var(--primary-color-light);
  }
`;

const SearchButton = styled.button`
  background-color: var(--primary-color);
  color: white;
  border: none;
  border-radius: var(--border-radius);
  padding: 0 1.5rem;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: background-color 0.2s;
  
  &:hover {
    background-color: var(--primary-color-dark);
  }
  
  &:disabled {
    background-color: var(--gray-400);
    cursor: not-allowed;
  }
`;

const StockCard = styled.div`
  background-color: white;
  border-radius: var(--border-radius);
  box-shadow: var(--box-shadow);
  padding: 2rem;
  margin-bottom: 2rem;
`;

const StockHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 2rem;
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 1rem;
  }
`;

const StockInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const StockName = styled.h2`
  font-size: 1.75rem;
  font-weight: 700;
  color: var(--gray-900);
  margin: 0;
`;

const StockSymbol = styled.div`
  font-size: 1rem;
  color: var(--gray-600);
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const StockPrice = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.5rem;
  
  @media (max-width: 768px) {
    align-items: flex-start;
  }
`;

const Price = styled.div`
  font-size: 2rem;
  font-weight: 700;
  color: var(--gray-900);
`;

const PriceChange = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1rem;
  font-weight: 500;
  color: ${props => props['data-positive'] === 'true' ? 'var(--success-color)' : 'var(--danger-color)'};
`;

const StockDetails = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;
`;

const DetailItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const DetailLabel = styled.div`
  font-size: 0.875rem;
  color: var(--gray-600);
`;

const DetailValue = styled.div`
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--gray-900);
`;

const SectionTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--gray-900);
  margin: 0 0 1.5rem 0;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const AIAnalysis = styled.div`
  background-color: var(--gray-50);
  border-radius: var(--border-radius);
  padding: 1.5rem;
  margin-top: 2rem;
`;

const AnalysisContent = styled.div`
  font-size: 1rem;
  line-height: 1.6;
  color: var(--gray-800);
  white-space: pre-line;
`;

const LoadingContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 3rem;
  background-color: white;
  border-radius: var(--border-radius);
  box-shadow: var(--box-shadow);
`;

const LoadingText = styled.div`
  font-size: 1.25rem;
  color: var(--gray-600);
`;

const ErrorContainer = styled.div`
  padding: 2rem;
  background-color: var(--danger-color-light);
  border-radius: var(--border-radius);
  color: var(--danger-color-dark);
  margin-bottom: 2rem;
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const ErrorIcon = styled.div`
  font-size: 2rem;
`;

const ErrorContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const ErrorTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 600;
  margin: 0;
`;

const ErrorMessage = styled.p`
  margin: 0;
`;

const Stocks = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [stockData, setStockData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [aiAnalysis, setAiAnalysis] = useState(null);
  const [analysisLoading, setAnalysisLoading] = useState(false);
  
  const handleSearch = async () => {
    if (!searchQuery) return;
    
    setLoading(true);
    setStockData(null);
    setError(null);
    setAiAnalysis(null);
    
    try {
      const response = await axios.get(`/api/stocks/${searchQuery}`);
      setStockData(response.data.stock);
      
      // Get AI analysis for the stock
      getAIAnalysis(response.data.stock.symbol);
    } catch (error) {
      console.error('Error fetching stock data:', error);
      setError({
        title: 'Failed to fetch stock data',
        message: error.response?.data?.message || 'Please check the stock symbol and try again.'
      });
    } finally {
      setLoading(false);
    }
  };
  
  const getAIAnalysis = async (symbol) => {
    setAnalysisLoading(true);
    
    try {
      const response = await axios.post('/api/ai/stock-analysis', { symbol });
      setAiAnalysis(response.data.analysis);
    } catch (error) {
      console.error('Error getting AI analysis:', error);
      setAiAnalysis('Unable to generate AI analysis at this time. Please try again later.');
    } finally {
      setAnalysisLoading(false);
    }
  };
  
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };
  
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 2
    }).format(amount);
  };
  
  const formatLargeNumber = (number) => {
    if (number >= 1e9) {
      return `${(number / 1e9).toFixed(2)} B`;
    } else if (number >= 1e6) {
      return `${(number / 1e6).toFixed(2)} M`;
    } else if (number >= 1e3) {
      return `${(number / 1e3).toFixed(2)} K`;
    }
    return number.toString();
  };
  
  return (
    <PageContainer>
      <PageHeader>
        <PageTitle>Stock Lookup</PageTitle>
        <PageDescription>
          Search for Indian stocks by symbol to view real-time market data and AI-powered analysis.
        </PageDescription>
      </PageHeader>
      
      <SearchContainer>
        <SearchInput
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Enter stock symbol (e.g., RELIANCE, TCS, INFY)"
        />
        <SearchButton onClick={handleSearch} disabled={!searchQuery || loading}>
          {loading ? 'Searching...' : (
            <>
              <FaSearch />
              Search
            </>
          )}
        </SearchButton>
      </SearchContainer>
      
      {error && (
        <ErrorContainer>
          <ErrorIcon>
            <FaInfoCircle />
          </ErrorIcon>
          <ErrorContent>
            <ErrorTitle>{error.title}</ErrorTitle>
            <ErrorMessage>{error.message}</ErrorMessage>
          </ErrorContent>
        </ErrorContainer>
      )}
      
      {loading ? (
        <LoadingContainer>
          <LoadingText>Loading stock data...</LoadingText>
        </LoadingContainer>
      ) : stockData ? (
        <StockCard>
          <StockHeader>
            <StockInfo>
              <StockName>{stockData.name}</StockName>
              <StockSymbol>{stockData.symbol} • {stockData.exchange}</StockSymbol>
            </StockInfo>
            
            <StockPrice>
              <Price>{formatCurrency(stockData.price)}</Price>
              <PriceChange data-positive={(stockData.change > 0).toString()}>
                {stockData.change > 0 ? <FaArrowUp /> : <FaArrowDown />}
                {formatCurrency(Math.abs(stockData.change))}
                ({Math.abs(stockData.changePercent).toFixed(2)}%)
              </PriceChange>
            </StockPrice>
          </StockHeader>
          
          <StockDetails>
            <DetailItem>
              <DetailLabel>Previous Close</DetailLabel>
              <DetailValue>{formatCurrency(stockData.previousClose)}</DetailValue>
            </DetailItem>
            
            <DetailItem>
              <DetailLabel>Open</DetailLabel>
              <DetailValue>{formatCurrency(stockData.open)}</DetailValue>
            </DetailItem>
            
            <DetailItem>
              <DetailLabel>Day's Range</DetailLabel>
              <DetailValue>{formatCurrency(stockData.low)} - {formatCurrency(stockData.high)}</DetailValue>
            </DetailItem>
            
            <DetailItem>
              <DetailLabel>52 Week Range</DetailLabel>
              <DetailValue>{formatCurrency(stockData.yearLow)} - {formatCurrency(stockData.yearHigh)}</DetailValue>
            </DetailItem>
            
            <DetailItem>
              <DetailLabel>Volume</DetailLabel>
              <DetailValue>{formatLargeNumber(stockData.volume)}</DetailValue>
            </DetailItem>
            
            <DetailItem>
              <DetailLabel>Market Cap</DetailLabel>
              <DetailValue>{formatLargeNumber(stockData.marketCap)}</DetailValue>
            </DetailItem>
            
            <DetailItem>
              <DetailLabel>P/E Ratio</DetailLabel>
              <DetailValue>{stockData.pe ? (typeof stockData.pe === 'number' ? stockData.pe.toFixed(2) : stockData.pe) : 'N/A'}</DetailValue>
            </DetailItem>
            
            <DetailItem>
              <DetailLabel>Dividend Yield</DetailLabel>
              <DetailValue>{stockData.dividendYield ? (typeof stockData.dividendYield === 'number' ? `${stockData.dividendYield.toFixed(2)}%` : `${stockData.dividendYield}%`) : 'N/A'}</DetailValue>
            </DetailItem>
          </StockDetails>
          
          <AIAnalysis>
            <SectionTitle>
              <FaRobot />
              AI Analysis
            </SectionTitle>
            
            {analysisLoading ? (
              <LoadingText>Generating AI analysis...</LoadingText>
            ) : (
              <AnalysisContent>{aiAnalysis}</AnalysisContent>
            )}
          </AIAnalysis>
        </StockCard>
      ) : null}
    </PageContainer>
  );
};

export default Stocks;