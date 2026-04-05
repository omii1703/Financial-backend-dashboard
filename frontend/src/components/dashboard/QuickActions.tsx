'use client';

import styled from 'styled-components';
import Link from 'next/link';
import { FiPlusCircle, FiMinusCircle, FiRepeat } from 'react-icons/fi';

const ActionGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: ${({ theme }) => theme.spacing.lg};
  margin-bottom: ${({ theme }) => theme.spacing['2xl']};
`;

const ActionCard = styled(Link)<{ variant: 'income' | 'expense' | 'transfer' }>`
  background-color: ${({ theme }) => theme.colors.surfaceContainer};
  border: 1px solid rgba(255, 255, 255, 0.03);
  border-radius: ${({ theme }) => theme.borderRadius.xl};
  padding: ${({ theme }) => theme.spacing.xl};
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.lg};
  text-decoration: none;
  transition: all 0.3s ease;
  
  &:hover {
    background-color: ${({ variant }) => {
      switch (variant) {
        case 'income': return 'rgba(16, 185, 129, 0.05)';
        case 'expense': return 'rgba(239, 68, 68, 0.05)';
        case 'transfer': return 'rgba(242, 202, 80, 0.05)';
      }
    }};
    border-color: ${({ variant }) => {
      switch (variant) {
        case 'income': return 'rgba(16, 185, 129, 0.2)';
        case 'expense': return 'rgba(239, 68, 68, 0.2)';
        case 'transfer': return 'rgba(242, 202, 80, 0.2)';
      }
    }};
    transform: translateY(-2px);
  }

  .icon {
    font-size: 1.5rem;
    color: ${({ variant, theme }) => {
      switch (variant) {
        case 'income': return theme.colors.income;
        case 'expense': return theme.colors.expense;
        case 'transfer': return theme.colors.primary;
      }
    }};
  }

  .text {
    display: flex;
    flex-direction: column;
    
    span:first-child {
      color: ${({ theme }) => theme.colors.text.primary};
      font-weight: 700;
      font-size: 0.875rem;
    }
    
    span:last-child {
      color: ${({ theme }) => theme.colors.text.light};
      font-size: 0.75rem;
    }
  }
`;

export const QuickActions = () => {
  return (
    <ActionGrid>
      <ActionCard href="/records/new?type=INCOME" variant="income">
        <FiPlusCircle className="icon" />
        <div className="text">
          <span>Add Income</span>
          <span>Register new entry</span>
        </div>
      </ActionCard>
      
      <ActionCard href="/records/new?type=EXPENSE" variant="expense">
        <FiMinusCircle className="icon" />
        <div className="text">
          <span>Add Expense</span>
          <span>Record a payment</span>
        </div>
      </ActionCard>
      
      <ActionCard href="/records/new?type=TRANSFER" variant="transfer">
        <FiRepeat className="icon" />
        <div className="text">
          <span>Transfer</span>
          <span>Move liquidity</span>
        </div>
      </ActionCard>
    </ActionGrid>
  );
};
