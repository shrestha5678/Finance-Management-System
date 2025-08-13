import React, { useState } from 'react';
import styled from 'styled-components';
import { FaChartLine, FaPlus, FaTrash, FaArrowUp, FaArrowDown } from 'react-icons/fa';

const PortfolioCard = styled.div`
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

const AddButton = styled.button`
  background-color: var(--primary-color);
  color: white;
  border: none;
  border-radius: var(--border-radius-sm);
  padding: 0.5rem 1rem;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: background-color 0.2s;
  
  &:hover {
    background-color: var(--primary-color-dark);
  }
`;

const PortfolioSummary = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
  padding: 1rem;
  background-color: var(--gray-50);
  border-radius: var(--border-radius-sm);
`;

const SummaryItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
`;

const SummaryLabel = styled.div`
  font-size: 0.75rem;
  color: var(--gray-600);
`;

const SummaryValue = styled.div`
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--gray-900);
`;

const StockTable = styled.div`
  overflow-x: auto;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
`;

const TableHead = styled.thead`
  background-color: var(--gray-50);
`;

const TableRow = styled.tr`
  border-bottom: 1px solid var(--gray-200);
  
  &:last-child {
    border-bottom: none;
  }
`;

const TableHeader = styled.th`
  padding: 0.75rem 1rem;
  text-align: left;
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--gray-600);
  text-transform: uppercase;
`;

const TableCell = styled.td`
  padding: 1rem;
  font-size: 0.875rem;
  color: var(--gray-800);
  white-space: nowrap;
`;

const StockName = styled.div`
  font-weight: 500;
  color: var(--gray-900);
`;

const StockSymbol = styled.div`
  font-size: 0.75rem;
  color: var(--gray-600);
`;

const ChangeIndicator = styled.div`
  display: flex;
  align-items: center;
  gap: 0.25rem;
  font-weight: 500;
  color: ${props => props['data-positive'] === 'true' ? 'var(--success-color)' : 'var(--danger-color)'};
`;

const ActionButton = styled.button`
  background: none;
  border: none;
  color: var(--danger-color);
  cursor: pointer;
  padding: 0.5rem;
  border-radius: var(--border-radius-sm);
  transition: background-color 0.2s;
  
  &:hover {
    background-color: var(--danger-color-light);
  }
`;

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
    margin-bottom: 1.5rem;
  }
`;

const Modal = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;

const ModalContent = styled.div`
  background-color: white;
  border-radius: var(--border-radius);
  box-shadow: var(--box-shadow-lg);
  padding: 2rem;
  width: 100%;
  max-width: 500px;
`;

const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
`;

const ModalTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--gray-900);
  margin: 0;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const Label = styled.label`
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--gray-700);
`;

const Input = styled.input`
  padding: 0.75rem;
  border: 1px solid var(--gray-300);
  border-radius: var(--border-radius-sm);
  font-size: 1rem;
  transition: border-color 0.2s;
  
  &:focus {
    outline: none;
    border-color: var(--primary-color);
    box-shadow: 0 0 0 2px var(--primary-color-light);
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  margin-top: 1rem;
`;

const Button = styled.button`
  padding: 0.75rem 1.5rem;
  border-radius: var(--border-radius-sm);
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
`;

const CancelButton = styled(Button)`
  background-color: white;
  border: 1px solid var(--gray-300);
  color: var(--gray-700);
  
  &:hover {
    background-color: var(--gray-100);
  }
`;

const SaveButton = styled(Button)`
  background-color: var(--primary-color);
  border: 1px solid var(--primary-color);
  color: white;
  
  &:hover {
    background-color: var(--primary-color-dark);
  }
`;

const SearchResults = styled.div`
  margin-top: 1rem;
  max-height: 200px;
  overflow-y: auto;
  border: 1px solid var(--gray-300);
  border-radius: var(--border-radius-sm);
`;

const SearchResultItem = styled.div`
  padding: 0.75rem 1rem;
  cursor: pointer;
  border-bottom: 1px solid var(--gray-200);
  
  &:last-child {
    border-bottom: none;
  }
  
  &:hover {
    background-color: var(--gray-100);
  }
`;

const StockNameResult = styled.div`
  font-weight: 500;
  color: var(--gray-900);
`;

const StockSymbolResult = styled.div`
  font-size: 0.75rem;
  color: var(--gray-600);
`;

const LoadingIndicator = styled.div`
  padding: 1rem;
  text-align: center;
  color: var(--gray-600);
`;

const PortfolioOverview = ({ portfolio, onAddStock, onDeleteStock }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedStock, setSelectedStock] = useState(null);
  const [quantity, setQuantity] = useState('');
  const [purchasePrice, setPurchasePrice] = useState('');
  
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };
  
  const handleOpenModal = () => {
    setIsModalOpen(true);
  };
  
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSearchQuery('');
    setSearchResults([]);
    setSelectedStock(null);
    setQuantity('');
    setPurchasePrice('');
  };
  
  const handleSearchChange = async (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    
    if (query.length < 2) {
      setSearchResults([]);
      return;
    }
    
    setIsLoading(true);
    
    try {
      const response = await fetch(`/api/stocks/search?query=${encodeURIComponent(query)}`);
      const data = await response.json();
      
      if (data.success) {
        setSearchResults(data.stocks);
      } else {
        setSearchResults([]);
      }
    } catch (error) {
      console.error('Error searching stocks:', error);
      alert('Error searching stocks: ' + error.message);
      setSearchResults([]);
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleSelectStock = (stock) => {
    setSelectedStock(stock);
    setSearchQuery(`${stock.name} (${stock.symbol})`);
    setSearchResults([]);
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!selectedStock) return;
    
    onAddStock({
      symbol: selectedStock.symbol,
      name: selectedStock.name,
      quantity: parseInt(quantity),
      purchasePrice: parseFloat(purchasePrice),
      currentPrice: selectedStock.price || parseFloat(purchasePrice), // Fallback to purchase price if no current price
    });
    
    handleCloseModal();
  };
  
  // Calculate portfolio summary
  const totalInvestment = portfolio.reduce((total, stock) => {
    return total + (stock.purchasePrice * stock.quantity);
  }, 0);
  
  const currentValue = portfolio.reduce((total, stock) => {
    return total + (stock.currentPrice * stock.quantity);
  }, 0);
  
  const totalGain = currentValue - totalInvestment;
  const gainPercentage = totalInvestment > 0 ? (totalGain / totalInvestment) * 100 : 0;
  
  return (
    <>
      <PortfolioCard>
        <CardHeader>
          <CardTitle>
            <FaChartLine />
            Stock Portfolio
          </CardTitle>
          <AddButton onClick={handleOpenModal}>
            <FaPlus />
            Add Stock
          </AddButton>
        </CardHeader>
        
        {portfolio.length > 0 ? (
          <>
            <PortfolioSummary>
              <SummaryItem>
                <SummaryLabel>Total Investment</SummaryLabel>
                <SummaryValue>{formatCurrency(totalInvestment)}</SummaryValue>
              </SummaryItem>
              
              <SummaryItem>
                <SummaryLabel>Current Value</SummaryLabel>
                <SummaryValue>{formatCurrency(currentValue)}</SummaryValue>
              </SummaryItem>
              
              <SummaryItem>
                <SummaryLabel>Total Gain/Loss</SummaryLabel>
                <SummaryValue>
                  <ChangeIndicator data-positive={(totalGain >= 0).toString()}>
                    {totalGain >= 0 ? <FaArrowUp /> : <FaArrowDown />}
                    {formatCurrency(Math.abs(totalGain))}
                  </ChangeIndicator>
                </SummaryValue>
              </SummaryItem>
              
              <SummaryItem>
                <SummaryLabel>Return</SummaryLabel>
                <SummaryValue>
                  <ChangeIndicator data-positive={(gainPercentage >= 0).toString()}>
                    {gainPercentage >= 0 ? <FaArrowUp /> : <FaArrowDown />}
                    {Math.abs(gainPercentage).toFixed(2)}%
                  </ChangeIndicator>
                </SummaryValue>
              </SummaryItem>
            </PortfolioSummary>
            
            <StockTable>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableHeader>Stock</TableHeader>
                    <TableHeader>Quantity</TableHeader>
                    <TableHeader>Avg. Price</TableHeader>
                    <TableHeader>Current Price</TableHeader>
                    <TableHeader>Value</TableHeader>
                    <TableHeader>Gain/Loss</TableHeader>
                    <TableHeader>Actions</TableHeader>
                  </TableRow>
                </TableHead>
                <tbody>
                  {portfolio.map((stock) => {
                    const value = stock.currentPrice * stock.quantity;
                    const cost = stock.purchasePrice * stock.quantity;
                    const gain = value - cost;
                    const gainPercentage = (gain / cost) * 100;
                    
                    return (
                      <TableRow key={stock.symbol}>
                        <TableCell>
                          <StockName>{stock.name}</StockName>
                          <StockSymbol>{stock.symbol}</StockSymbol>
                        </TableCell>
                        <TableCell>{stock.quantity}</TableCell>
                        <TableCell>{formatCurrency(stock.purchasePrice)}</TableCell>
                        <TableCell>{formatCurrency(stock.currentPrice)}</TableCell>
                        <TableCell>{formatCurrency(value)}</TableCell>
                        <TableCell>
                          <ChangeIndicator data-positive={(gain >= 0).toString()}>
                            {gain >= 0 ? <FaArrowUp /> : <FaArrowDown />}
                            {formatCurrency(Math.abs(gain))}
                            <span>({Math.abs(gainPercentage).toFixed(2)}%)</span>
                          </ChangeIndicator>
                        </TableCell>
                        <TableCell>
                          <ActionButton onClick={() => onDeleteStock(stock.symbol)}>
                            <FaTrash />
                          </ActionButton>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </tbody>
              </Table>
            </StockTable>
          </>
        ) : (
          <EmptyState>
            <FaChartLine />
            <h3>No stocks in portfolio</h3>
            <p>Add stocks to your portfolio to track their performance</p>
            <AddButton onClick={handleOpenModal}>
              <FaPlus />
              Add Your First Stock
            </AddButton>
          </EmptyState>
        )}
      </PortfolioCard>
      
      {isModalOpen && (
        <Modal>
          <ModalContent>
            <ModalHeader>
              <ModalTitle>Add Stock</ModalTitle>
            </ModalHeader>
            
            <Form onSubmit={handleSubmit}>
              <FormGroup>
                <Label htmlFor="stock">Search Stock</Label>
                <Input
                  id="stock"
                  type="text"
                  value={searchQuery}
                  onChange={handleSearchChange}
                  placeholder="Search by name or symbol"
                  required
                />
                
                {isLoading && (
                  <LoadingIndicator>Searching stocks...</LoadingIndicator>
                )}
                
                {searchResults.length > 0 && (
                  <SearchResults>
                    {searchResults.map((stock) => (
                      <SearchResultItem
                        key={stock.symbol}
                        onClick={() => handleSelectStock(stock)}
                      >
                        <StockNameResult>{stock.name}</StockNameResult>
                        <StockSymbolResult>{stock.symbol}</StockSymbolResult>
                      </SearchResultItem>
                    ))}
                  </SearchResults>
                )}
              </FormGroup>
              
              {selectedStock && (
                <>
                  <FormGroup>
                    <Label htmlFor="quantity">Quantity</Label>
                    <Input
                      id="quantity"
                      type="number"
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      min="1"
                      step="1"
                      required
                    />
                  </FormGroup>
                  
                  <FormGroup>
                    <Label htmlFor="purchasePrice">Purchase Price (₹)</Label>
                    <Input
                      id="purchasePrice"
                      type="number"
                      value={purchasePrice}
                      onChange={(e) => setPurchasePrice(e.target.value)}
                      min="0.01"
                      step="0.01"
                      required
                    />
                  </FormGroup>
                </>
              )}
              
              <ButtonGroup>
                <CancelButton type="button" onClick={handleCloseModal}>
                  Cancel
                </CancelButton>
                <SaveButton type="submit" disabled={!selectedStock || !quantity || !purchasePrice}>
                  Add to Portfolio
                </SaveButton>
              </ButtonGroup>
            </Form>
          </ModalContent>
        </Modal>
      )}
    </>
  );
};

export default PortfolioOverview;