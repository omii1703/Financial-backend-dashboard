'use client';

import styled from 'styled-components';
import { Role, RecordType } from '@/types';

interface BadgeProps {
  variant?: 'role' | 'status' | 'type' | 'default';
  value?: Role | RecordType | string | boolean;
  text?: string;
}

const StyledBadge = styled.span<BadgeProps>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: ${({ theme }) => `${theme.spacing.xs} ${theme.spacing.md}`};
  font-size: ${({ theme }) => theme.fontSize.xs};
  font-weight: ${({ theme }) => theme.fontWeight.semibold};
  border-radius: ${({ theme }) => theme.borderRadius.full};
  white-space: nowrap;

  ${({ variant = 'default', value, theme }) => {
    if (variant === 'role') {
      switch (value) {
        case Role.ADMIN:
          return `background-color: #fee2e2; color: #991b1b;`;
        case Role.ANALYST:
          return `background-color: #fef3c7; color: #92400e;`;
        case Role.VIEWER:
          return `background-color: #dbeafe; color: #0c2d6b;`;
        default:
          return `background-color: ${theme.colors.light}; color: ${theme.colors.text.primary};`;
      }
    }

    if (variant === 'type') {
      switch (value) {
        case 'INCOME':
        case RecordType.INCOME:
          return `background-color: #dcfce7; color: #166534;`;
        case 'EXPENSE':
        case RecordType.EXPENSE:
          return `background-color: #fee2e2; color: #991b1b;`;
        case 'TRANSFER':
        case RecordType.TRANSFER:
          return `background-color: #dbeafe; color: #0c2d6b;`;
        default:
          return `background-color: ${theme.colors.light}; color: ${theme.colors.text.primary};`;
      }
    }

    if (variant === 'status') {
      return value === 'active' || value === true
        ? `background-color: #dcfce7; color: #166534;`
        : `background-color: #f3f4f6; color: #6b7280;`;
    }

    return `background-color: ${theme.colors.light}; color: ${theme.colors.text.primary};`;
  }}
`;

export const Badge: React.FC<BadgeProps & { children?: React.ReactNode }> = ({
  variant,
  value,
  text,
  children,
}) => (
  <StyledBadge variant={variant} value={value}>
    {text || children}
  </StyledBadge>
);
