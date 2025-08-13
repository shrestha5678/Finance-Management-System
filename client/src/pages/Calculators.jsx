import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { FaCalculator, FaMoneyBillWave, FaHome, FaChartLine, FaFileInvoiceDollar } from 'react-icons/fa';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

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

const TabsContainer = styled.div`
  display: flex;
  border-bottom: 1px solid var(--gray-300);
  margin-bottom: 2rem;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  
  &::-webkit-scrollbar {
    height: 0;
    width: 0;
  }
`;

const Tab = styled.button`
  padding: 1rem 1.5rem;
  background: none;
  border: none;
  border-bottom: 2px solid ${props => props['data-active'] === 'true' ? 'var(--primary-color)' : 'transparent'};
  color: ${props => props['data-active'] === 'true' ? 'var(--primary-color)' : 'var(--gray-600)'};
  font-weight: ${props => props['data-active'] === 'true' ? '600' : '500'};
  font-size: 1rem;
  cursor: pointer;
  white-space: nowrap;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.2s;
  
  &:hover {
    color: ${props => props['data-active'] === 'true' ? 'var(--primary-color)' : 'var(--gray-900)'};
  }
`;

const CalculatorCard = styled.div`
  background-color: white;
  border-radius: var(--border-radius);
  box-shadow: var(--box-shadow);
  padding: 2rem;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  max-width: 800px;
`;

const FormRow = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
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
  display: flex;
  align-items: center;
  gap: 0.5rem;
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

const Select = styled.select`
  padding: 0.75rem;
  border: 1px solid var(--gray-300);
  border-radius: var(--border-radius-sm);
  font-size: 1rem;
  transition: border-color 0.2s;
  background-color: white;
  
  &:focus {
    outline: none;
    border-color: var(--primary-color);
    box-shadow: 0 0 0 2px var(--primary-color-light);
  }
`;

const CalculateButton = styled.button`
  background-color: var(--primary-color);
  color: white;
  border: none;
  border-radius: var(--border-radius);
  padding: 0.75rem 1.5rem;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  transition: background-color 0.2s;
  max-width: 200px;
  
  &:hover {
    background-color: var(--primary-color-dark);
  }
  
  &:disabled {
    background-color: var(--gray-400);
    cursor: not-allowed;
  }
`;

const ResultsContainer = styled.div`
  margin-top: 2rem;
  padding-top: 2rem;
  border-top: 1px solid var(--gray-200);
`;

const ResultsTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--gray-900);
  margin-bottom: 1.5rem;
`;

const ResultsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
`;

const ResultItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const ResultLabel = styled.div`
  font-size: 0.875rem;
  color: var(--gray-600);
`;

const ResultValue = styled.div`
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--gray-900);
`;

const TableContainer = styled.div`
  margin-top: 2rem;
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
  padding: 0.75rem 1rem;
  font-size: 0.875rem;
  color: var(--gray-800);
`;

const Calculators = () => {
  const { type } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('tax');
  const [loading, setLoading] = useState(false);
  
  // Set active tab based on URL parameter
  useEffect(() => {
    if (type) {
      setActiveTab(type);
    } else {
      // If no type parameter, default to tax calculator
      navigate('/calculators/tax', { replace: true });
    }
  }, [type, navigate]);
  
  // Tax Calculator State
  const [taxInput, setTaxInput] = useState({
    income: '',
    deductions: '',
    regime: 'old'
  });
  const [taxResults, setTaxResults] = useState(null);
  
  // EMI Calculator State
  const [emiInput, setEmiInput] = useState({
    principal: '',
    interestRate: '',
    tenure: ''
  });
  const [emiResults, setEmiResults] = useState(null);
  
  // Home Loan Calculator State
  const [homeLoanInput, setHomeLoanInput] = useState({
    principal: '',
    interestRate: '',
    tenure: '',
    downPayment: ''
  });
  const [homeLoanResults, setHomeLoanResults] = useState(null);
  
  // SIP Calculator State
  const [sipInput, setSipInput] = useState({
    amount: '',
    interestRate: '',
    tenure: ''
  });
  const [sipResults, setSipResults] = useState(null);
  
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };
  
  // Tax Calculator
  const handleTaxInputChange = (e) => {
    const { name, value } = e.target;
    setTaxInput(prev => ({ ...prev, [name]: value }));
  };
  
  const calculateTax = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const response = await axios.post('/api/calculators/tax', taxInput);
      setTaxResults(response.data);
    } catch (error) {
      console.error('Error calculating tax:', error);
      alert('Error calculating tax: ' + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };
  
  // EMI Calculator
  const handleEmiInputChange = (e) => {
    const { name, value } = e.target;
    setEmiInput(prev => ({ ...prev, [name]: value }));
  };
  
  const calculateEmi = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      // Convert client parameter names to match server expectations
      const serverParams = {
        principal: emiInput.principal,
        rate: emiInput.interestRate,
        tenure: emiInput.tenure
      };
      const response = await axios.post('/api/calculators/emi', serverParams);
      setEmiResults(response.data);
    } catch (error) {
      console.error('Error calculating EMI:', error);
      alert('Error calculating EMI: ' + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };
  
  // Home Loan Calculator
  const handleHomeLoanInputChange = (e) => {
    const { name, value } = e.target;
    setHomeLoanInput(prev => ({ ...prev, [name]: value }));
  };
  
  const calculateHomeLoan = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      // Convert client parameter names to match server expectations
      const serverParams = {
        propertyValue: homeLoanInput.principal,
        downPayment: homeLoanInput.downPayment,
        rate: homeLoanInput.interestRate,
        tenure: homeLoanInput.tenure
      };
      const response = await axios.post('/api/calculators/home-loan', serverParams);
      setHomeLoanResults(response.data);
    } catch (error) {
      console.error('Error calculating home loan:', error);
      alert('Error calculating home loan: ' + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };
  
  // SIP Calculator
  const handleSipInputChange = (e) => {
    const { name, value } = e.target;
    setSipInput(prev => ({ ...prev, [name]: value }));
  };
  
  const calculateSip = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const serverParams = {
        amount: sipInput.amount,
        rate: sipInput.interestRate,
        tenure: sipInput.tenure
      };
      const response = await axios.post('/api/calculators/sip', serverParams);
      setSipResults(response.data);
    } catch (error) {
      console.error('Error calculating SIP:', error);
      alert('Error calculating SIP: ' + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <PageContainer>
      <PageHeader>
        <PageTitle>Financial Calculators</PageTitle>
        <PageDescription>
          Use our financial calculators to plan your finances, calculate taxes, EMIs, home loans, and SIP investments.
        </PageDescription>
      </PageHeader>
      
      <TabsContainer>
        <Tab 
          data-active={(activeTab === 'tax').toString()} 
          onClick={() => navigate('/calculators/tax')}
        >
          <FaFileInvoiceDollar />
          Tax Calculator
        </Tab>
        <Tab 
          data-active={(activeTab === 'emi').toString()} 
          onClick={() => navigate('/calculators/emi')}
        >
          <FaMoneyBillWave />
          EMI Calculator
        </Tab>
        <Tab 
          data-active={(activeTab === 'home-loan').toString()} 
          onClick={() => navigate('/calculators/home-loan')}
        >
          <FaHome />
          Home Loan Calculator
        </Tab>
        <Tab 
          data-active={(activeTab === 'sip').toString()} 
          onClick={() => navigate('/calculators/sip')}
        >
          <FaChartLine />
          SIP Calculator
        </Tab>
      </TabsContainer>
      
      <CalculatorCard>
        {activeTab === 'tax' && (
          <>
            <Form onSubmit={calculateTax}>
              <FormRow>
                <FormGroup>
                  <Label htmlFor="income">Annual Income (₹)</Label>
                  <Input
                    id="income"
                    name="income"
                    type="number"
                    value={taxInput.income}
                    onChange={handleTaxInputChange}
                    placeholder="Enter your annual income"
                    min="0"
                    required
                  />
                </FormGroup>
                
                <FormGroup>
                  <Label htmlFor="deductions">Total Deductions (₹)</Label>
                  <Input
                    id="deductions"
                    name="deductions"
                    type="number"
                    value={taxInput.deductions}
                    onChange={handleTaxInputChange}
                    placeholder="Enter total deductions"
                    min="0"
                  />
                </FormGroup>
              </FormRow>
              
              <FormRow>
                <FormGroup>
                  <Label htmlFor="regime">Tax Regime</Label>
                  <Select
                    id="regime"
                    name="regime"
                    value={taxInput.regime}
                    onChange={handleTaxInputChange}
                  >
                    <option value="old">Old Regime</option>
                    <option value="new">New Regime</option>
                  </Select>
                </FormGroup>
              </FormRow>
              
              <CalculateButton type="submit" disabled={loading}>
                <FaCalculator />
                {loading ? 'Calculating...' : 'Calculate Tax'}
              </CalculateButton>
            </Form>
            
            {taxResults && (
              <ResultsContainer>
                <ResultsTitle>Tax Calculation Results</ResultsTitle>
                
                <ResultsGrid>
                  <ResultItem>
                    <ResultLabel>Taxable Income</ResultLabel>
                    <ResultValue>{formatCurrency(taxResults.taxableIncome)}</ResultValue>
                  </ResultItem>
                  
                  <ResultItem>
                    <ResultLabel>Total Tax</ResultLabel>
                    <ResultValue>{formatCurrency(taxResults.totalTax)}</ResultValue>
                  </ResultItem>
                  
                  <ResultItem>
                    <ResultLabel>Effective Tax Rate</ResultLabel>
                    <ResultValue>{taxResults.effectiveTaxRate}</ResultValue>
                  </ResultItem>
                  
                  <ResultItem>
                    <ResultLabel>Take Home Income</ResultLabel>
                    <ResultValue>{formatCurrency(taxInput.income - taxResults.totalTax)}</ResultValue>
                  </ResultItem>
                </ResultsGrid>
                
                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableHeader>Income Slab</TableHeader>
                        <TableHeader>Tax Rate</TableHeader>
                        <TableHeader>Tax Amount</TableHeader>
                      </TableRow>
                    </TableHead>
                    <tbody>
                      {taxInput.regime === 'old' ? (
                        // Old regime slabs
                        <>
                          <TableRow>
                            <TableCell>Up to ₹2,50,000</TableCell>
                            <TableCell>0%</TableCell>
                            <TableCell>{formatCurrency(0)}</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell>₹2,50,001 to ₹5,00,000</TableCell>
                            <TableCell>5%</TableCell>
                            <TableCell>{formatCurrency(taxResults.taxableIncome > 250000 ? Math.min(taxResults.taxableIncome - 250000, 250000) * 0.05 : 0)}</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell>₹5,00,001 to ₹10,00,000</TableCell>
                            <TableCell>20%</TableCell>
                            <TableCell>{formatCurrency(taxResults.taxableIncome > 500000 ? Math.min(taxResults.taxableIncome - 500000, 500000) * 0.2 : 0)}</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell>Above ₹10,00,000</TableCell>
                            <TableCell>30%</TableCell>
                            <TableCell>{formatCurrency(taxResults.taxableIncome > 1000000 ? (taxResults.taxableIncome - 1000000) * 0.3 : 0)}</TableCell>
                          </TableRow>
                        </>
                      ) : (
                        // New regime slabs
                        <>
                          <TableRow>
                            <TableCell>Up to ₹3,00,000</TableCell>
                            <TableCell>0%</TableCell>
                            <TableCell>{formatCurrency(0)}</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell>₹3,00,001 to ₹6,00,000</TableCell>
                            <TableCell>5%</TableCell>
                            <TableCell>{formatCurrency(taxResults.taxableIncome > 300000 ? Math.min(taxResults.taxableIncome - 300000, 300000) * 0.05 : 0)}</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell>₹6,00,001 to ₹9,00,000</TableCell>
                            <TableCell>10%</TableCell>
                            <TableCell>{formatCurrency(taxResults.taxableIncome > 600000 ? Math.min(taxResults.taxableIncome - 600000, 300000) * 0.1 : 0)}</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell>₹9,00,001 to ₹12,00,000</TableCell>
                            <TableCell>15%</TableCell>
                            <TableCell>{formatCurrency(taxResults.taxableIncome > 900000 ? Math.min(taxResults.taxableIncome - 900000, 300000) * 0.15 : 0)}</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell>₹12,00,001 to ₹15,00,000</TableCell>
                            <TableCell>20%</TableCell>
                            <TableCell>{formatCurrency(taxResults.taxableIncome > 1200000 ? Math.min(taxResults.taxableIncome - 1200000, 300000) * 0.2 : 0)}</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell>Above ₹15,00,000</TableCell>
                            <TableCell>30%</TableCell>
                            <TableCell>{formatCurrency(taxResults.taxableIncome > 1500000 ? (taxResults.taxableIncome - 1500000) * 0.3 : 0)}</TableCell>
                          </TableRow>
                        </>
                      )}
                      <TableRow>
                        <TableCell><strong>Health & Education Cess</strong></TableCell>
                        <TableCell>4%</TableCell>
                        <TableCell>{formatCurrency(taxResults.cess)}</TableCell>
                      </TableRow>
                    </tbody>
                  </Table>
                </TableContainer>
              </ResultsContainer>
            )}
          </>
        )}
        
        {activeTab === 'emi' && (
          <>
            <Form onSubmit={calculateEmi}>
              <FormRow>
                <FormGroup>
                  <Label htmlFor="principal">Loan Amount (₹)</Label>
                  <Input
                    id="principal"
                    name="principal"
                    type="number"
                    value={emiInput.principal}
                    onChange={handleEmiInputChange}
                    placeholder="Enter loan amount"
                    min="1000"
                    required
                  />
                </FormGroup>
                
                <FormGroup>
                  <Label htmlFor="interestRate">Interest Rate (% p.a.)</Label>
                  <Input
                    id="interestRate"
                    name="interestRate"
                    type="number"
                    value={emiInput.interestRate}
                    onChange={handleEmiInputChange}
                    placeholder="Enter interest rate"
                    min="1"
                    max="30"
                    step="0.1"
                    required
                  />
                </FormGroup>
              </FormRow>
              
              <FormRow>
                <FormGroup>
                  <Label htmlFor="tenure">Loan Tenure (months)</Label>
                  <Input
                    id="tenure"
                    name="tenure"
                    type="number"
                    value={emiInput.tenure}
                    onChange={handleEmiInputChange}
                    placeholder="Enter loan tenure in months"
                    min="1"
                    max="360"
                    required
                  />
                </FormGroup>
              </FormRow>
              
              <CalculateButton type="submit" disabled={loading}>
                <FaCalculator />
                {loading ? 'Calculating...' : 'Calculate EMI'}
              </CalculateButton>
            </Form>
            
            {emiResults && (
              <ResultsContainer>
                <ResultsTitle>EMI Calculation Results</ResultsTitle>
                
                <ResultsGrid>
                  <ResultItem>
                    <ResultLabel>Monthly EMI</ResultLabel>
                    <ResultValue>{formatCurrency(emiResults.emi)}</ResultValue>
                  </ResultItem>
                  
                  <ResultItem>
                    <ResultLabel>Total Interest</ResultLabel>
                    <ResultValue>{formatCurrency(emiResults.totalInterest)}</ResultValue>
                  </ResultItem>
                  
                  <ResultItem>
                    <ResultLabel>Total Payment</ResultLabel>
                    <ResultValue>{formatCurrency(emiResults.totalAmount)}</ResultValue>
                  </ResultItem>
                  
                  <ResultItem>
                    <ResultLabel>Interest to Loan Ratio</ResultLabel>
                    <ResultValue>{emiResults.interestToLoanRatio}</ResultValue>
                  </ResultItem>
                </ResultsGrid>
              </ResultsContainer>
            )}
          </>
        )}
        
        {activeTab === 'home-loan' && (
          <>
            <Form onSubmit={calculateHomeLoan}>
              <FormRow>
                <FormGroup>
                  <Label htmlFor="principal">Property Value (₹)</Label>
                  <Input
                    id="principal"
                    name="principal"
                    type="number"
                    value={homeLoanInput.principal}
                    onChange={handleHomeLoanInputChange}
                    placeholder="Enter property value"
                    min="100000"
                    required
                  />
                </FormGroup>
                
                <FormGroup>
                  <Label htmlFor="downPayment">Down Payment (₹)</Label>
                  <Input
                    id="downPayment"
                    name="downPayment"
                    type="number"
                    value={homeLoanInput.downPayment}
                    onChange={handleHomeLoanInputChange}
                    placeholder="Enter down payment amount"
                    min="0"
                  />
                </FormGroup>
              </FormRow>
              
              <FormRow>
                <FormGroup>
                  <Label htmlFor="interestRate">Interest Rate (% p.a.)</Label>
                  <Input
                    id="interestRate"
                    name="interestRate"
                    type="number"
                    value={homeLoanInput.interestRate}
                    onChange={handleHomeLoanInputChange}
                    placeholder="Enter interest rate"
                    min="1"
                    max="20"
                    step="0.1"
                    required
                  />
                </FormGroup>
                
                <FormGroup>
                  <Label htmlFor="tenure">Loan Tenure (years)</Label>
                  <Input
                    id="tenure"
                    name="tenure"
                    type="number"
                    value={homeLoanInput.tenure}
                    onChange={handleHomeLoanInputChange}
                    placeholder="Enter loan tenure in years"
                    min="1"
                    max="30"
                    required
                  />
                </FormGroup>
              </FormRow>
              
              <CalculateButton type="submit" disabled={loading}>
                <FaCalculator />
                {loading ? 'Calculating...' : 'Calculate Home Loan'}
              </CalculateButton>
            </Form>
            
            {homeLoanResults && (
              <ResultsContainer>
                <ResultsTitle>Home Loan Calculation Results</ResultsTitle>
                
                <ResultsGrid>
                  <ResultItem>
                    <ResultLabel>Loan Amount</ResultLabel>
                    <ResultValue>{formatCurrency(homeLoanResults.loanAmount)}</ResultValue>
                  </ResultItem>
                  
                  <ResultItem>
                    <ResultLabel>Monthly EMI</ResultLabel>
                    <ResultValue>{formatCurrency(homeLoanResults.emi)}</ResultValue>
                  </ResultItem>
                  
                  <ResultItem>
                    <ResultLabel>Total Interest</ResultLabel>
                    <ResultValue>{formatCurrency(homeLoanResults.totalInterest)}</ResultValue>
                  </ResultItem>
                  
                  <ResultItem>
                    <ResultLabel>Total Payment</ResultLabel>
                    <ResultValue>{formatCurrency(homeLoanResults.totalAmount)}</ResultValue>
                  </ResultItem>
                </ResultsGrid>
                
                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableHeader>Year</TableHeader>
                        <TableHeader>Principal Paid</TableHeader>
                        <TableHeader>Interest Paid</TableHeader>
                        <TableHeader>Remaining Balance</TableHeader>
                      </TableRow>
                    </TableHead>
                    <tbody>
                      {homeLoanResults.yearlySchedule.map((year, index) => (
                        <TableRow key={index}>
                          <TableCell>{year.year}</TableCell>
                          <TableCell>{formatCurrency(year.principalPaid)}</TableCell>
                          <TableCell>{formatCurrency(year.interestPaid)}</TableCell>
                          <TableCell>{formatCurrency(year.remainingBalance)}</TableCell>
                        </TableRow>
                      ))}
                    </tbody>
                  </Table>
                </TableContainer>
              </ResultsContainer>
            )}
          </>
        )}
        
        {activeTab === 'sip' && (
          <>
            <Form onSubmit={calculateSip}>
              <FormRow>
                <FormGroup>
                  <Label htmlFor="amount">Monthly Investment (₹)</Label>
                  <Input
                    id="amount"
                    name="amount"
                    type="number"
                    value={sipInput.amount}
                    onChange={handleSipInputChange}
                    placeholder="Enter monthly investment amount"
                    min="100"
                    required
                  />
                </FormGroup>
                
                <FormGroup>
                  <Label htmlFor="interestRate">Expected Return Rate (% p.a.)</Label>
                  <Input
                    id="interestRate"
                    name="interestRate"
                    type="number"
                    value={sipInput.interestRate}
                    onChange={handleSipInputChange}
                    placeholder="Enter expected annual return rate"
                    min="1"
                    max="30"
                    step="0.1"
                    required
                  />
                </FormGroup>
              </FormRow>
              
              <FormRow>
                <FormGroup>
                  <Label htmlFor="tenure">Investment Period (years)</Label>
                  <Input
                    id="tenure"
                    name="tenure"
                    type="number"
                    value={sipInput.tenure}
                    onChange={handleSipInputChange}
                    placeholder="Enter investment period in years"
                    min="1"
                    max="50"
                    required
                  />
                </FormGroup>
              </FormRow>
              
              <CalculateButton type="submit" disabled={loading}>
                <FaCalculator />
                {loading ? 'Calculating...' : 'Calculate SIP'}
              </CalculateButton>
            </Form>
            
            {sipResults && (
              <ResultsContainer>
                <ResultsTitle>SIP Calculation Results</ResultsTitle>
                
                <ResultsGrid>
                  <ResultItem>
                    <ResultLabel>Total Investment</ResultLabel>
                    <ResultValue>{formatCurrency(sipResults.investedAmount)}</ResultValue>
                  </ResultItem>
                  
                  <ResultItem>
                    <ResultLabel>Estimated Returns</ResultLabel>
                    <ResultValue>{formatCurrency(sipResults.estimatedReturns)}</ResultValue>
                  </ResultItem>
                  
                  <ResultItem>
                    <ResultLabel>Total Value</ResultLabel>
                    <ResultValue>{formatCurrency(sipResults.totalValue)}</ResultValue>
                  </ResultItem>
                  
                  <ResultItem>
                    <ResultLabel>Wealth Gain</ResultLabel>
                    <ResultValue>{(parseFloat(sipResults.totalValue) / parseFloat(sipResults.investedAmount)).toFixed(2)}x</ResultValue>
                  </ResultItem>
                </ResultsGrid>
                
                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableHeader>Year</TableHeader>
                        <TableHeader>Investment Amount</TableHeader>
                        <TableHeader>Interest Earned</TableHeader>
                        <TableHeader>Total Value</TableHeader>
                      </TableRow>
                    </TableHead>
                    <tbody>
                      {sipResults.yearlyGrowth.map((year, index) => (
                        <TableRow key={index}>
                          <TableCell>{year.year}</TableCell>
                          <TableCell>{formatCurrency(year.investedAmount)}</TableCell>
                          <TableCell>{formatCurrency(year.estimatedReturns)}</TableCell>
                          <TableCell>{formatCurrency(year.totalValue)}</TableCell>
                        </TableRow>
                      ))}
                    </tbody>
                  </Table>
                </TableContainer>
              </ResultsContainer>
            )}
          </>
        )}
      </CalculatorCard>
    </PageContainer>
  );
};

export default Calculators;