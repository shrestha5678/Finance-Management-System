import React from 'react';
import styled from 'styled-components';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';

const FooterContainer = styled.footer`
  background-color: white;
  padding: 1.5rem 2rem;
  border-top: 1px solid var(--gray-200);
  margin-top: auto;
  position: fixed;
  bottom: 0;
  left: 0;
  z-index: 10;
  width: 100%;
  box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.05);
`;

const FooterContent = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  
  @media (min-width: 768px) {
    flex-direction: row;
  }
`;

const FooterText = styled.p`
  margin: 0;
  color: var(--gray-600);
  font-size: 0.875rem;
`;

const FooterLinks = styled.div`
  display: flex;
  gap: 1rem;
`;

const FooterLink = styled.a`
  color: var(--gray-600);
  font-size: 1.25rem;
  transition: color 0.3s ease;
  
  &:hover {
    color: var(--primary-color);
  }
`;

const Footer = () => {
  return (
    <FooterContainer>
      <FooterContent>
        <FooterText>
          © {new Date().getFullYear()} Finance Manager. All rights reserved.
        </FooterText>
        <FooterLinks>
          <FooterLink href="https://github.com" target="_blank" rel="noopener noreferrer">
            <FaGithub />
          </FooterLink>
          <FooterLink href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
            <FaLinkedin />
          </FooterLink>
          <FooterLink href="https://twitter.com" target="_blank" rel="noopener noreferrer">
            <FaTwitter />
          </FooterLink>
        </FooterLinks>
      </FooterContent>
    </FooterContainer>
  );
};

export default Footer;