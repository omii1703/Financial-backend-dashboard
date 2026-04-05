'use client';

import styled from 'styled-components';
import { Record } from '@/types/record.types';
import { format } from 'date-fns';
import { Badge } from '@/components/ui/Badge';

const Container = styled.div`
  background-color: ${({ theme }) => theme.colors.background};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  padding: ${({ theme }) => theme.spacing['2xl']};
  box-shadow: ${({ theme }) => theme.shadow.sm};
`;

const Title = styled.h3`
  margin: 0 0 ${({ theme }) => theme.spacing.lg} 0;
  font-size: ${({ theme }) => theme.fontSize.lg};
  color: ${({ theme }) => theme.colors.text.primary};
`;

const List = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.md};
`;

const ActivityItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: ${({ theme }) => theme.spacing.md};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};

  &:last-child {
    border-bottom: none;
  }
`;

const ItemInfo = styled.div`
  display: flex;
  flex-direction: column;
`;

const ItemTitle = styled.span`
  font-weight: 500;
  color: ${({ theme }) => theme.colors.text.primary};
`;

const ItemDate = styled.span`
  font-size: ${({ theme }) => theme.fontSize.xs};
  color: ${({ theme }) => theme.colors.text.secondary};
`;

const Amount = styled.span<{ $type: 'INCOME' | 'EXPENSE' | 'TRANSFER' }>`
  font-weight: 600;
  color: ${({ $type, theme }) => 
    $type === 'INCOME' ? '#10b981' : 
    $type === 'EXPENSE' ? '#ef4444' : 
    theme.colors.text.primary};
`;

interface RecentActivityProps {
  records: Record[];
}

export const RecentActivity = ({ records }: RecentActivityProps) => {
  if (!records || records.length === 0) {
    return (
      <Container>
        <Title>Recent Activity</Title>
        <div style={{ textAlign: 'center', padding: '1rem', color: '#9ca3af' }}>
          No recent activity
        </div>
      </Container>
    );
  }

  return (
    <Container>
      <Title>Recent Activity</Title>
      <List>
        {records.map((record) => (
          <ActivityItem key={record.id}>
            <ItemInfo>
              <ItemTitle>{record.category?.name || 'Uncategorized'}</ItemTitle>
              <ItemDate>{format(new Date(record.date), 'MMM d, yyyy')}</ItemDate>
            </ItemInfo>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <Badge variant={record.type.toLowerCase() as any}>
                {record.type}
              </Badge>
              <Amount $type={record.type}>
                {record.type === 'EXPENSE' ? '-' : ''}${record.amount.toLocaleString()}
              </Amount>
            </div>
          </ActivityItem>
        ))}
      </List>
    </Container>
  );
};
