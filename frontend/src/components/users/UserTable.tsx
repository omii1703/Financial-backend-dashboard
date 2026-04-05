'use client';

import styled from 'styled-components';
import { User } from '@/types';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Spinner } from '@/components/ui/Spinner';

const TableContainer = styled.div`
  background-color: ${({ theme }) => theme.colors.background};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  overflow: hidden;
  box-shadow: ${({ theme }) => theme.shadow.sm};
`;

const StyledTable = styled.table`
  width: 100%;
  border-collapse: collapse;

  thead {
    background-color: ${({ theme }) => theme.colors.light};
    border-bottom: 2px solid ${({ theme }) => theme.colors.border};
  }

  th {
    text-align: left;
    padding: ${({ theme }) => theme.spacing.lg};
    font-weight: ${({ theme }) => theme.fontWeight.semibold};
    color: ${({ theme }) => theme.colors.text.primary};
    font-size: ${({ theme }) => theme.fontSize.sm};
  }

  td {
    padding: ${({ theme }) => theme.spacing.lg};
    border-bottom: 1px solid ${({ theme }) => theme.colors.border};
    font-size: ${({ theme }) => theme.fontSize.sm};
    color: ${({ theme }) => theme.colors.text.primary};
  }

  tbody tr:hover {
    background-color: ${({ theme }) => theme.colors.light};
  }

  tbody tr:last-child td {
    border-bottom: none;
  }
`;

const ActionCell = styled.td`
  text-align: right;

  button {
    background: none;
    border: none;
    color: ${({ theme }) => theme.colors.primary};
    cursor: pointer;
    font-size: ${({ theme }) => theme.fontSize.sm};
    font-weight: ${({ theme }) => theme.fontWeight.semibold};
    margin-left: ${({ theme }) => theme.spacing.lg};
    transition: color 0.2s ease;

    &:hover {
      color: ${({ theme }) => theme.colors.secondary};
    }
  }
`;

interface UserTableProps {
  users: User[];
  isLoading?: boolean;
  onViewDetails?: (user: User) => void;
}

export const UserTable = ({ users, isLoading, onViewDetails }: UserTableProps) => {
  if (isLoading) return <Spinner />;

  if (!users || users.length === 0) {
    return (
      <TableContainer>
        <div style={{ padding: '2rem', textAlign: 'center', color: '#9ca3af' }}>
          No users found
        </div>
      </TableContainer>
    );
  }

  return (
    <TableContainer>
      <StyledTable>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th style={{ textAlign: 'right' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>
                <Badge variant="role" value={user.role}>
                  {user.role}
                </Badge>
              </td>
              {onViewDetails && (
                <ActionCell>
                  <button onClick={() => onViewDetails(user)}>View Details</button>
                </ActionCell>
              )}
            </tr>
          ))}
        </tbody>
      </StyledTable>
    </TableContainer>
  );
};
