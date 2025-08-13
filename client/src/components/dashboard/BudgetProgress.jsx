import React, { useState } from 'react';
import styled from 'styled-components';
import { FaWallet, FaEdit } from 'react-icons/fa';

const BudgetCard = styled.div`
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

const EditButton = styled.button`
  background: none;
  border: none;
  color: var(--primary-color);
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
  padding: 0.5rem;
  border-radius: var(--border-radius-sm);
  transition: background-color 0.2s;
  
  &:hover {
    background-color: var(--primary-color-light);
  }
`;

const BudgetInfo = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
`;

const BudgetAmount = styled.div`
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--gray-900);
`;

const BudgetStatus = styled.div`
  font-size: 0.875rem;
  font-weight: 500;
  color: ${props => {
    const percent = parseFloat(props['data-percent']) || 0;
    if (percent >= 90) return 'var(--danger-color)';
    if (percent >= 75) return 'var(--warning-color)';
    return 'var(--success-color)';
  }};
`;

const ProgressBarContainer = styled.div`
  width: 100%;
  height: 0.75rem;
  background-color: var(--gray-200);
  border-radius: var(--border-radius-sm);
  overflow: hidden;
  margin-bottom: 0.5rem;
`;

const ProgressBar = styled.div`
  height: 100%;
  width: ${props => Math.min(parseFloat(props['data-percent']) || 0, 100)}%;
  background-color: ${props => {
    const percent = parseFloat(props['data-percent']) || 0;
    if (percent >= 90) return 'var(--danger-color)';
    if (percent >= 75) return 'var(--warning-color)';
    return 'var(--success-color)';
  }};
  transition: width 0.3s ease;
`;

const BudgetDetails = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: 0.875rem;
  color: var(--gray-600);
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

const Message = styled.div`
  padding: 0.75rem;
  border-radius: var(--border-radius-sm);
  font-size: 0.875rem;
  text-align: center;
  margin-top: 1rem;
  ${props => props.type === 'success' && `
    background-color: var(--success-light);
    color: var(--success-color);
  `}
  ${props => props.type === 'error' && `
    background-color: var(--danger-light);
    color: var(--danger-color);
  `}
  ${props => props.type === 'info' && `
    background-color: var(--primary-color-light);
    color: var(--primary-color);
  `}
`;

const BudgetProgress = ({ budget, expenses, onUpdateBudget, budgetMessage, budgetMessageType }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [budgetAmount, setBudgetAmount] = useState(budget || 0);
  
  const totalExpenses = expenses.reduce((total, expense) => total + parseFloat(expense.amount), 0);
  const percentage = budget && budget > 0 ? (totalExpenses / budget) * 100 : 0;
  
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
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    onUpdateBudget(parseFloat(budgetAmount));
    setIsModalOpen(false);
  };
  
  return (
    <>
      <BudgetCard>
        <CardHeader>
          <CardTitle>
            <FaWallet />
            Monthly Budget
          </CardTitle>
          <EditButton onClick={handleOpenModal}>
            <FaEdit />
            Edit Budget
          </EditButton>
        </CardHeader>
        
        <BudgetInfo>
          <BudgetAmount>{formatCurrency(budget || 0)}</BudgetAmount>
          <BudgetStatus data-percent={percentage.toString()}>
            {percentage.toFixed(0)}% used
          </BudgetStatus>
        </BudgetInfo>
        
        <ProgressBarContainer>
          <ProgressBar data-percent={percentage.toString()} />
        </ProgressBarContainer>
        
        <BudgetDetails>
          <span>Spent: {formatCurrency(totalExpenses)}</span>
          <span>Remaining: {formatCurrency((budget || 0) - totalExpenses)}</span>
        </BudgetDetails>

        {budgetMessage && <Message type={budgetMessageType}>{budgetMessage}</Message>}
      </BudgetCard>
      
      {isModalOpen && (
        <Modal>
          <ModalContent>
            <ModalHeader>
              <ModalTitle>Update Budget</ModalTitle>
            </ModalHeader>
            
            <Form onSubmit={handleSubmit}>
              <FormGroup>
                <Label htmlFor="budget">Monthly Budget Amount (₹)</Label>
                <Input
                  id="budget"
                  type="number"
                  value={budgetAmount}
                  onChange={(e) => setBudgetAmount(e.target.value)}
                  min="0"
                  step="1000"
                  required
                />
              </FormGroup>
              
              <ButtonGroup>
                <CancelButton type="button" onClick={handleCloseModal}>
                  Cancel
                </CancelButton>
                <SaveButton type="submit">
                  Save Budget
                </SaveButton>
              </ButtonGroup>
            </Form>
          </ModalContent>
        </Modal>
      )}
    </>
  );
};

export default BudgetProgress;