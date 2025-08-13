import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import styled from 'styled-components';
import { 
  FaTimes, 
  FaHome, 
  FaChartLine, 
  FaCalculator, 
  FaRobot,
  FaMoneyBillWave,
  FaRegCreditCard,
  FaHome as FaHouse,
  FaPiggyBank
} from 'react-icons/fa';

const SidebarContainer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 250px;
  height: 100%;
  max-height: 100vh;
  background-color: white;
  box-shadow: 2px 0 5px rgba(0, 0, 0, 0.1);
  z-index: 5;
  transform: ${(props) => props['data-open'] === 'true' ? 'translateX(0)' : 'translateX(-100%)'} ;
  transition: transform 0.3s ease;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  
  @media (min-width: 768px) {
    transform: translateX(0);
  }
`;

const SidebarHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem;
  border-bottom: 1px solid var(--gray-200);
`;

const SidebarTitle = styled.h2`
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--primary-color);
  margin: 0;
`;

const CloseButton = styled.button`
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
  
  @media (min-width: 768px) {
    display: none;
  }
`;

const SidebarContent = styled.div`
  flex: 1;
  padding: 1.5rem 0;
  overflow-y: auto;
`;

const SidebarSection = styled.div`
  margin-bottom: 2rem;
`;

const SectionTitle = styled.h3`
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--gray-500);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: 0 1.5rem;
  margin-bottom: 0.75rem;
`;

const SidebarMenu = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

const SidebarMenuItem = styled.li`
  margin: 0.25rem 0;
`;

const SidebarLink = styled(Link)`
  display: flex;
  align-items: center;
  padding: 0.75rem 1.5rem;
  color: ${({ 'data-active': active }) => active === 'true' ? 'var(--primary-color)' : 'var(--gray-700)'};
  background-color: ${({ 'data-active': active }) => active === 'true' ? 'var(--gray-100)' : 'transparent'};
  font-weight: ${({ 'data-active': active }) => active === 'true' ? '600' : '500'};
  text-decoration: none;
  transition: all 0.3s ease;
  border-left: 3px solid ${({ 'data-active': active }) => active === 'true' ? 'var(--primary-color)' : 'transparent'};
  
  &:hover {
    background-color: var(--gray-100);
    color: var(--primary-color);
  }
  
  svg {
    margin-right: 0.75rem;
    font-size: 1.25rem;
  }
`;

const SidebarFooter = styled.div`
  padding: 1.5rem;
  border-top: 1px solid var(--gray-200);
  text-align: center;
  font-size: 0.875rem;
  color: var(--gray-500);
`;

const Sidebar = ({ open, toggleSidebar }) => {
  const location = useLocation();
  
  const isActive = (path) => {
    return location.pathname === path;
  };
  
  return (
    <SidebarContainer data-open={open.toString()}>
      <SidebarHeader>
        <SidebarTitle>Finance Manager</SidebarTitle>
        <CloseButton onClick={toggleSidebar}>
          <FaTimes />
        </CloseButton>
      </SidebarHeader>
      
      <SidebarContent>
        <SidebarSection>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarLink to="/" data-active={isActive('/').toString()}>
                <FaHome />
                Dashboard
              </SidebarLink>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarLink to="/stocks" data-active={isActive('/stocks').toString()}>
                <FaChartLine />
                Stocks
              </SidebarLink>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarSection>
        
        <SidebarSection>
          <SectionTitle>Calculators</SectionTitle>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarLink to="/calculators/tax" data-active={isActive('/calculators/tax').toString()}>
                <FaCalculator />
                Tax Calculator
              </SidebarLink>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarLink to="/calculators/emi" data-active={isActive('/calculators/emi').toString()}>
                <FaRegCreditCard />
                EMI Calculator
              </SidebarLink>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarLink to="/calculators/home-loan" data-active={isActive('/calculators/home-loan').toString()}>
                <FaHouse />
                Home Loan Calculator
              </SidebarLink>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarLink to="/calculators/sip" data-active={isActive('/calculators/sip').toString()}>
                <FaPiggyBank />
                SIP Calculator
              </SidebarLink>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarSection>
        
        <SidebarSection>
          <SectionTitle>AI Tools</SectionTitle>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarLink to="/ai-advisor" data-active={isActive('/ai-advisor').toString()}>
                <FaRobot />
                AI Advisor
              </SidebarLink>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarSection>
      </SidebarContent>
      
      <SidebarFooter>
        Finance Manager © {new Date().getFullYear()}
      </SidebarFooter>
    </SidebarContainer>
  );
};

export default Sidebar;