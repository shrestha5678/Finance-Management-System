import React from 'react';
import styled from 'styled-components';

const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;

const ModalContent = styled.div`
  background: var(--light-color);
  padding: 2rem;
  border-radius: var(--border-radius);
  box-shadow: var(--box-shadow);
  width: 90%;
  max-width: 600px;
  max-height: 80vh;
  overflow-y: auto;
  position: relative;
`;

const CloseButton = styled.button`
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: var(--gray-600);
  &:hover {
    color: var(--primary-color);
  }
`;

const ModalTitle = styled.h2`
  color: var(--primary-color);
  margin-bottom: 1.5rem;
  font-size: 1.8rem;
`;

const SectionTitle = styled.h3`
  color: var(--secondary-color);
  margin-top: 1.5rem;
  margin-bottom: 0.8rem;
  font-size: 1.4rem;
`;

const Paragraph = styled.p`
  color: var(--gray-700);
  margin-bottom: 1rem;
  line-height: 1.6;
`;

const HelpModal = ({ onClose }) => {
  return (
    <ModalOverlay onClick={onClose}>
      <ModalContent onClick={e => e.stopPropagation()}>
        <CloseButton onClick={onClose}>&times;</CloseButton>
        <ModalTitle>Help & FAQ</ModalTitle>

        <SectionTitle>What is Finance Manager?</SectionTitle>
        <Paragraph>
          Finance Manager is a comprehensive web application designed to help you manage your personal finances effectively. 
          It provides tools for tracking stocks, calculating taxes, managing EMIs, and offers AI-powered financial advice.
        </Paragraph>

        <SectionTitle>How to use the Dashboard?</SectionTitle>
        <Paragraph>
          The Dashboard provides an overview of your financial health. You can see summaries of your investments, 
          upcoming payments, and quick links to other features. Customize your dashboard by adding widgets that matter most to you.
        </Paragraph>

        <SectionTitle>How to use the Stock Tracker?</SectionTitle>
        <Paragraph>
          In the Stocks section, you can add and monitor your stock investments. Enter the stock symbol, quantity, and purchase price 
          to track your portfolio's performance in real-time. You can also view historical data and market trends.
        </Paragraph>

        <SectionTitle>How to use the Calculators?</SectionTitle>
        <Paragraph>
          Finance Manager includes various calculators:
          <ul>
            <li><b>Tax Calculator:</b> Estimate your income tax based on your earnings and deductions.</li>
            <li><b>EMI Calculator:</b> Calculate Equated Monthly Installments for loans (e.g., home, car, personal).</li>
            <li><b>SIP Calculator:</b> Project the returns on your Systematic Investment Plans.</li>
          </ul>
          Simply input the required values, and the calculator will provide instant results.
        </Paragraph>

        <SectionTitle>How to use the AI Advisor?</SectionTitle>
        <Paragraph>
          The AI Advisor is your personal financial assistant. Ask questions about investments, savings, market trends, 
          or any financial topic, and the AI will provide personalized advice and insights. You can type your questions 
          or choose from suggested topics.
        </Paragraph>

        <SectionTitle>Is my data secure?</SectionTitle>
        <Paragraph>
          Yes, we prioritize the security of your financial data. All data is encrypted and stored securely. 
          We adhere to industry best practices to ensure your information is protected.
        </Paragraph>

        <SectionTitle>How to get support?</SectionTitle>
        <Paragraph>
          If you have any further questions or need assistance, please refer to our comprehensive 
          <a href="#" onClick={(e) => e.preventDefault()}>User Guide</a> or contact our support team at 
          <a href="mailto:support@financemanager.com">support@financemanager.com</a>.
        </Paragraph>
      </ModalContent>
    </ModalOverlay>
  );
};

export default HelpModal;