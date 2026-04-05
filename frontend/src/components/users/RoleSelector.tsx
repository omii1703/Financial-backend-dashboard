'use client';

import styled from 'styled-components';
import { Role } from '@/types';

const SelectorContainer = styled.select`
  padding: ${({ theme }) => `${theme.spacing.sm} ${theme.spacing.md}`};
  font-size: ${({ theme }) => theme.fontSize.sm};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  cursor: pointer;
  transition: all 0.2s ease;
  appearance: none;
  background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
  background-repeat: no-repeat;
  background-position: right ${({ theme }) => theme.spacing.sm} center;
  background-size: 1rem;
  padding-right: 1.5rem;

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.primary};
    box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
  }

  &:disabled {
    background-color: ${({ theme }) => theme.colors.light};
    cursor: not-allowed;
    opacity: 0.6;
  }
`;

interface RoleSelectorProps {
  value: Role;
  onChange: (role: Role) => void;
  disabled?: boolean;
}

export const RoleSelector = ({ value, onChange, disabled }: RoleSelectorProps) => {
  return (
    <SelectorContainer
      value={value}
      onChange={(e) => onChange(e.target.value as Role)}
      disabled={disabled}
    >
      <option value={Role.VIEWER}>Viewer</option>
      <option value={Role.ANALYST}>Analyst</option>
      <option value={Role.ADMIN}>Admin</option>
    </SelectorContainer>
  );
};
