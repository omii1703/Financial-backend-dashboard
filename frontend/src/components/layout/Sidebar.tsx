'use client';

import styled from 'styled-components';
import Link from 'next/link';
import { useRole } from '@/hooks/useRole';
import { Role } from '@/types';
import { FiHome, FiFileText, FiUsers, FiLogOut } from 'react-icons/fi';
import { useAuth } from '@/hooks/useAuth';

const SidebarContainer = styled.nav`
  width: 250px;
  background-color: #080808;
  color: ${({ theme }) => theme.colors.text.primary};
  padding: ${({ theme }) => theme.spacing.xl};
  height: 100vh;
  position: fixed;
  left: 0;
  top: 0;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  border-right: 1px solid rgba(242, 202, 80, 0.05);

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    display: none;
  }
`;

const Logo = styled.div`
  font-size: ${({ theme }) => theme.fontSize['2xl']};
  font-weight: ${({ theme }) => theme.fontWeight.extraBold};
  margin-bottom: ${({ theme }) => theme.spacing['4xl']};
  background: linear-gradient(135deg, #f2ca50 0%, #d4af37 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
`;

const NavList = styled.ul`
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.sm};
  flex: 1;
`;

const NavItem = styled.li`
  a {
    display: flex;
    align-items: center;
    gap: ${({ theme }) => theme.spacing.lg};
    color: ${({ theme }) => theme.colors.text.secondary};
    padding: ${({ theme }) => `${theme.spacing.md} ${theme.spacing.lg}`};
    border-radius: ${({ theme }) => theme.borderRadius.xl};
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    font-weight: ${({ theme }) => theme.fontWeight.medium};
    font-size: ${({ theme }) => theme.fontSize.sm};
    letter-spacing: 0.02em;

    &:hover {
      background-color: rgba(242, 202, 80, 0.05);
      color: ${({ theme }) => theme.colors.primary};
      transform: translateX(4px);
    }

    &.active {
      background-color: rgba(242, 202, 80, 0.1);
      color: ${({ theme }) => theme.colors.primary};
    }

    svg {
      width: 1.2rem;
      height: 1.2rem;
      stroke-width: 2;
    }
  }
`;

const NavFooter = styled.div`
  padding-top: ${({ theme }) => theme.spacing.lg};
  margin-top: auto;

  button {
    width: 100%;
    display: flex;
    align-items: center;
    gap: ${({ theme }) => theme.spacing.lg};
    color: ${({ theme }) => theme.colors.text.light};
    background: none;
    border: none;
    padding: ${({ theme }) => `${theme.spacing.md} ${theme.spacing.lg}`};
    border-radius: ${({ theme }) => theme.borderRadius.xl};
    cursor: pointer;
    transition: all 0.3s ease;
    font-weight: ${({ theme }) => theme.fontWeight.medium};
    font-size: ${({ theme }) => theme.fontSize.sm};

    &:hover {
      background-color: rgba(239, 68, 68, 0.05);
      color: #ef4444;
    }
  }
`;

import { useHasMounted } from '@/hooks/useHasMounted';

export const Sidebar = () => {
  const hasMounted = useHasMounted();
  const { canViewRecords, canViewUsers } = useRole();
  const { logout } = useAuth();

  if (!hasMounted) {
    return <SidebarContainer />;
  }

  return (
    <SidebarContainer>
      <Logo>Vault</Logo>
      <NavList>
        <NavItem>
          <Link href="/dashboard">
            <FiHome /> Dashboard
          </Link>
        </NavItem>
        {canViewRecords() && (
          <NavItem>
            <Link href="/records">
              <FiFileText /> Records
            </Link>
          </NavItem>
        )}
        {canViewUsers() && (
          <NavItem>
            <Link href="/users">
              <FiUsers /> Users
            </Link>
          </NavItem>
        )}
      </NavList>
      <NavFooter>
        <button onClick={logout}>
          <FiLogOut /> Logout
        </button>
      </NavFooter>
    </SidebarContainer>
  );
};
