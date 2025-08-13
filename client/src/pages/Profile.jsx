import { useState } from 'react';
import styled from 'styled-components';
import { FaUser, FaEnvelope, FaCalendarAlt, FaEdit } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';

const ProfileContainer = styled.div`
  padding: 2rem;
  background-color: var(--gray-50);
  min-height: calc(100vh - 160px);
`;

const ProfileHeader = styled.div`
  margin-bottom: 2rem;
`;

const ProfileTitle = styled.h1`
  font-size: 1.75rem;
  font-weight: 700;
  color: var(--gray-800);
  margin-bottom: 0.5rem;
`;

const ProfileDescription = styled.p`
  color: var(--gray-600);
  font-size: 0.875rem;
`;

const ProfileCard = styled.div`
  background-color: white;
  border-radius: 10px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  padding: 2rem;
  max-width: 800px;
  margin: 0 auto;
`;

const ProfileSection = styled.div`
  margin-bottom: 2rem;
  
  &:last-child {
    margin-bottom: 0;
  }
`;

const ProfileSectionTitle = styled.h2`
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--gray-800);
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  
  svg {
    margin-right: 0.5rem;
    color: var(--primary-color);
  }
`;

const ProfileInfo = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
  
  @media (min-width: 640px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

const ProfileItem = styled.div`
  padding: 1rem;
  border-radius: 5px;
  background-color: var(--gray-50);
`;

const ProfileItemLabel = styled.div`
  font-size: 0.75rem;
  font-weight: 500;
  color: var(--gray-500);
  margin-bottom: 0.25rem;
`;

const ProfileItemValue = styled.div`
  font-size: 1rem;
  color: var(--gray-800);
`;

const Profile = () => {
  const { user } = useAuth();
  
  // Format date for display
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };
  
  return (
    <ProfileContainer>
      <ProfileHeader>
        <ProfileTitle>Your Profile</ProfileTitle>
        <ProfileDescription>
          View and manage your account information
        </ProfileDescription>
      </ProfileHeader>
      
      <ProfileCard>
        <ProfileSection>
          <ProfileSectionTitle>
            <FaUser />
            Account Information
          </ProfileSectionTitle>
          
          <ProfileInfo>
            <ProfileItem>
              <ProfileItemLabel>Full Name</ProfileItemLabel>
              <ProfileItemValue>{user?.name}</ProfileItemValue>
            </ProfileItem>
            
            <ProfileItem>
              <ProfileItemLabel>Email Address</ProfileItemLabel>
              <ProfileItemValue>{user?.email}</ProfileItemValue>
            </ProfileItem>
          </ProfileInfo>
        </ProfileSection>
        
        <ProfileSection>
          <ProfileSectionTitle>
            <FaCalendarAlt />
            Account Details
          </ProfileSectionTitle>
          
          <ProfileInfo>
            <ProfileItem>
              <ProfileItemLabel>Member Since</ProfileItemLabel>
              <ProfileItemValue>
                {user?.createdAt ? formatDate(user.createdAt) : 'N/A'}
              </ProfileItemValue>
            </ProfileItem>
          </ProfileInfo>
        </ProfileSection>
      </ProfileCard>
    </ProfileContainer>
  );
};

export default Profile;