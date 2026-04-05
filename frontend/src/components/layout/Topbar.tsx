'use client';

import styled from 'styled-components';
import { useAuthStore } from '@/store';
import { useAuth } from '@/hooks/useAuth';
import { Badge } from '@/components/ui/Badge';
import { FiLogOut } from 'react-icons/fi';

const TopbarContainer = styled.header`
  background: rgba(14, 14, 14, 0.7);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(242, 202, 80, 0.05);
  padding: ${({ theme }) => `${theme.spacing.lg} ${theme.spacing['2xl']}`};
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xl};
  position: sticky;
  top: 0;
  z-index: 10;
`;

const UserInfo = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.lg};
`;

const UserDetails = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;

  .name {
    font-weight: ${({ theme }) => theme.fontWeight.semibold};
    color: ${({ theme }) => theme.colors.text.primary};
    font-size: ${({ theme }) => theme.fontSize.sm};
  }

  .email {
    font-size: ${({ theme }) => theme.fontSize.xs};
    color: ${({ theme }) => theme.colors.text.light};
  }
`;

const LogoutButton = styled.button`
  background: rgba(239, 68, 68, 0.1);
  border: 1px solid rgba(239, 68, 68, 0.2);
  cursor: pointer;
  color: #ef4444;
  padding: ${({ theme }) => `${theme.spacing.sm} ${theme.spacing.md}`};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
  font-size: ${({ theme }) => theme.fontSize.xs};
  font-weight: ${({ theme }) => theme.fontWeight.medium};

  &:hover {
    background: rgba(239, 68, 68, 0.2);
    transform: scale(1.02);
  }

  svg {
    width: 1rem;
    height: 1rem;
  }
`;

export const Topbar = () => {
  const { user } = useAuthStore();
  const { logout } = useAuth();

  return (
    <TopbarContainer>
      {user && (
        <>
          <UserInfo>
            <UserDetails>
              <div className="name">{user.name}</div>
              <div className="email">{user.email}</div>
            </UserDetails>
            <Badge variant="role" value={user.role}>
              {user.role}
            </Badge>
          </UserInfo>
          <LogoutButton onClick={logout}>
            <FiLogOut /> Logout
          </LogoutButton>
        </>
      )}
    </TopbarContainer>
  );
};
