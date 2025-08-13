import React from 'react';
import { Link } from 'react-router-dom';
import { FaBars, FaChartLine, FaUser, FaQuestionCircle } from 'react-icons/fa';
import styled from 'styled-components';

const NavbarContainer = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background-color: white;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 10;
  width: 100%;
`;

const Logo = styled(Link)`
  display: flex;
  align-items: center;
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--primary-color);
  text-decoration: none;
  
  svg {
    margin-right: 0.5rem;
    font-size: 1.75rem;
  }
`;

const NavLinks = styled.div`
  display: none;
  
  @media (min-width: 768px) {
    display: flex;
    gap: 1.5rem;
  }
`;

const NavLink = styled(Link)`
  color: var(--gray-700);
  font-weight: 500;
  text-decoration: none;
  padding: 0.5rem 0;
  transition: color 0.3s ease;
  
  &:hover {
    color: var(--primary-color);
  }
`;

const NavActions = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const MenuButton = styled.button`
  background: none;
  border: none;
  color: var(--gray-700);
  font-size: 1.25rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.5rem;
  transition: color 0.3s ease;
  
  &:hover {
    color: var(--primary-color);
  }
  
  @media (min-width: 768px) {
    display: none;
  }
`;

const UserButton = styled.button`
  background: none;
  border: none;
  color: var(--gray-700);
  font-size: 1.25rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.5rem;
  transition: color 0.3s ease;
  
  &:hover {
    color: var(--primary-color);
  }
`;

const HelpButton = styled.button`
  background: none;
  border: none;
  color: var(--gray-700);
  font-size: 1.25rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.5rem;
  transition: color 0.3s ease;
  
  &:hover {
    color: var(--primary-color);
  }
`;

const Navbar = ({ toggleSidebar, toggleHelpModal }) => {
  return (
    <NavbarContainer>
      <Logo to="/">
        <FaChartLine />
        <span>Finance Manager</span>
      </Logo>
      
      <NavLinks>
        <NavLink to="/">Dashboard</NavLink>
        <NavLink to="/stocks">Stocks</NavLink>
        <NavLink to="/calculators/tax">Tax Calculator</NavLink>
        <NavLink to="/calculators/emi">EMI Calculator</NavLink>
        <NavLink to="/ai-advisor">AI Advisor</NavLink>
      </NavLinks>
      
      <NavActions>
        <HelpButton onClick={toggleHelpModal} title="Help">
          <FaQuestionCircle />
        </HelpButton>
        <UserButton title="Profile">
          <FaUser />
        </UserButton>
        <MenuButton onClick={toggleSidebar} title="Menu">
          <FaBars />
        </MenuButton>
      </NavActions>
    </NavbarContainer>
  );
};

export default Navbar;