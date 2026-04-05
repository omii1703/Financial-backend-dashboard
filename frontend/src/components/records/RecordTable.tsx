'use client';

import styled from 'styled-components';
import { Record, RecordType } from '@/types';
import { Badge } from '@/components/ui/Badge';
import { format } from 'date-fns';
import { Spinner } from '@/components/ui/Spinner';

const TableContainer = styled.div`
  background-color: ${({ theme }) => theme.colors.surfaceContainer};
  border: 1px solid rgba(242, 202, 80, 0.05);
  border-radius: ${({ theme }) => theme.borderRadius.xl};
  overflow: hidden;
  box-shadow: ${({ theme }) => theme.shadow.xl};
`;

const StyledTable = styled.table`
  width: 100%;
  border-collapse: collapse;

  thead {
    background-color: #080808;
    border-bottom: 1px solid rgba(242, 202, 80, 0.1);
  }

  th {
    text-align: left;
    padding: ${({ theme }) => `${theme.spacing.lg} ${theme.spacing.xl}`};
    font-weight: ${({ theme }) => theme.fontWeight.semibold};
    color: ${({ theme }) => theme.colors.text.secondary};
    font-size: ${({ theme }) => theme.fontSize.xs};
    text-transform: uppercase;
    letter-spacing: 0.1em;
  }

  td {
    padding: ${({ theme }) => `${theme.spacing.lg} ${theme.spacing.xl}`};
    border-bottom: 1px solid rgba(255, 255, 255, 0.02);
    font-size: ${({ theme }) => theme.fontSize.sm};
    color: ${({ theme }) => theme.colors.text.primary};
    font-weight: ${({ theme }) => theme.fontWeight.medium};
  }

  tbody tr {
    transition: all 0.2s ease;
    
    &:hover {
      background-color: rgba(242, 202, 80, 0.03);
    }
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
    font-size: ${({ theme }) => theme.fontSize.xs};
    font-weight: ${({ theme }) => theme.fontWeight.bold};
    margin-left: ${({ theme }) => theme.spacing.xl};
    transition: all 0.2s ease;
    text-transform: uppercase;
    letter-spacing: 0.05em;

    &:hover {
      color: ${({ theme }) => theme.colors.primaryHover};
      transform: scale(1.05);
    }

    &.delete {
      color: ${({ theme }) => theme.colors.danger};
      opacity: 0.8;

      &:hover {
        opacity: 1;
        color: #ff5f7e;
      }
    }
  }
`;

interface RecordTableProps {
  records: Record[];
  isLoading?: boolean;
  onEdit?: (record: Record) => void;
  onDelete?: (record: Record) => void;
}

export const RecordTable = ({ records, isLoading, onEdit, onDelete }: RecordTableProps) => {
  if (isLoading) return <Spinner />;

  if (!records || records.length === 0) {
    return (
      <TableContainer>
        <div style={{ padding: '2rem', textAlign: 'center', color: '#9ca3af' }}>
          No records found
        </div>
      </TableContainer>
    );
  }

  return (
    <TableContainer>
      <StyledTable>
        <thead>
          <tr>
            <th>Date</th>
            <th>Category</th>
            <th>Description</th>
            <th>Type</th>
            <th>Amount</th>
            {(onEdit || onDelete) && <th style={{ textAlign: 'right' }}>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {records.map((record) => (
            <tr key={record.id}>
              <td>{format(new Date(record.date), 'MMM dd, yyyy')}</td>
              <td>{record.category?.name || 'Unknown'}</td>
              <td>{record.description}</td>
              <td>
                <Badge variant="type" value={record.type}>
                  {record.type}
                </Badge>
              </td>
              <td
                style={{
                  color:
                    record.type === RecordType.INCOME
                      ? '#10b981'
                      : record.type === RecordType.EXPENSE
                        ? '#ef4444'
                        : '#3b82f6',
                  fontWeight: 600,
                }}
              >
                {record.type === RecordType.INCOME ? '+' : '-'}${Math.abs(record.amount).toLocaleString('en-US', {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </td>
              {(onEdit || onDelete) && (
                <ActionCell>
                  {onEdit && (
                    <button onClick={() => onEdit(record)}>Edit</button>
                  )}
                  {onDelete && (
                    <button className="delete" onClick={() => onDelete(record)}>
                      Delete
                    </button>
                  )}
                </ActionCell>
              )}
            </tr>
          ))}
        </tbody>
      </StyledTable>
    </TableContainer>
  );
};
