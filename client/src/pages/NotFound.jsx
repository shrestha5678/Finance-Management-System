import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { FaExclamationTriangle, FaHome } from 'react-icons/fa';

const NotFoundContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 4rem 2rem;
  min-height: 60vh;
`;

const Icon = styled.div`
  font-size: 4rem;
  color: var(--warning-color);
  margin-bottom: 2rem;
`;

const Title = styled.h1`
  font-size: 3rem;
  font-weight: 700;
  color: var(--gray-900);
  margin-bottom: 1rem;
`;

const Message = styled.p`
  font-size: 1.25rem;
  color: var(--gray-600);
  max-width: 600px;
  margin-bottom: 2rem;
`;

const HomeButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background-color: var(--primary-color);
  color: white;
  padding: 0.75rem 1.5rem;
  border-radius: var(--border-radius);
  font-weight: 500;
  text-decoration: none;
  transition: background-color 0.2s;
  
  &:hover {
    background-color: var(--primary-color-dark);
  }
`;

const NotFound = () => {
  return (
    <NotFoundContainer>
      <Icon>
        <FaExclamationTriangle />
      </Icon>
      <Title>404</Title>
      <Message>
        Oops! The page you're looking for doesn't exist or has been moved.
      </Message>
      <HomeButton to="/">
        <FaHome />
        Back to Dashboard
      </HomeButton>
    </NotFoundContainer>
  );
};

export default NotFound;