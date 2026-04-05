'use client';

import styled from 'styled-components';
import { FiTrendingUp, FiTrendingDown, FiDollarSign } from 'react-icons/fi';

const CardContainer = styled.div`
  background-color: ${({ theme }) => theme.colors.surfaceContainer};
  background-image: linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0) 100%);
  border: 1px solid rgba(242, 202, 80, 0.1);
  border-radius: ${({ theme }) => theme.borderRadius['2xl']};
  padding: ${({ theme }) => theme.spacing['2xl']};
  box-shadow: ${({ theme }) => theme.shadow.lg};
  position: relative;
  overflow: hidden;
  backdrop-filter: blur(20px);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(90deg, rgba(242, 202, 80, 0.3) 0%, transparent 100%);
  }

  &:hover {
    transform: translateY(-4px);
    border-color: rgba(242, 202, 80, 0.3);
    box-shadow: 0 20px 40px -12px rgba(242, 202, 80, 0.15);
  }
`;

const CardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${({ theme }) => theme.spacing.lg};
`;

const CardTitle = styled.h3`
  margin: 0;
  font-size: ${({ theme }) => theme.fontSize.sm};
  font-weight: ${({ theme }) => theme.fontWeight.medium};
  color: ${({ theme }) => theme.colors.text.secondary};
  text-transform: uppercase;
  letter-spacing: 0.1em;
`;

const IconWrapper = styled.div<{ type: 'income' | 'expense' | 'balance' }>`
  width: 44px;
  height: 44px;
  border-radius: ${({ theme }) => theme.borderRadius.xl};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.25rem;
  background: ${({ type, theme }) => {
    switch (type) {
      case 'income': return 'rgba(16, 185, 129, 0.1)';
      case 'expense': return 'rgba(239, 68, 68, 0.1)';
      case 'balance': return 'rgba(242, 202, 80, 0.1)';
    }
  }};
  color: ${({ type, theme }) => {
    switch (type) {
      case 'income': return theme.colors.income;
      case 'expense': return theme.colors.expense;
      case 'balance': return theme.colors.primary;
    }
  }};
  border: 1px solid rgba(255, 255, 255, 0.05);
`;

const CardValue = styled.div`
  font-size: ${({ theme }) => theme.fontSize['3xl']};
  font-weight: ${({ theme }) => theme.fontWeight.extraBold};
  background: linear-gradient(135deg, #f2ca50 0%, #d4af37 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: ${({ theme }) => theme.spacing.xs};
  letter-spacing: -0.02em;
`;

const CardSubtitle = styled.p`
  margin: 0;
  font-size: ${({ theme }) => theme.fontSize.xs};
  color: ${({ theme }) => theme.colors.text.light};
`;

interface SummaryCardProps {
  title: string;
  value: number;
  type: 'income' | 'expense' | 'balance';
  subtitle?: string;
  prefix?: string;
}

export const SummaryCard = ({ title, value, type, subtitle, prefix = '$' }: SummaryCardProps) => {
  const icon =
    type === 'income' ? (
      <FiTrendingUp />
    ) : type === 'expense' ? (
      <FiTrendingDown />
    ) : (
      <FiDollarSign />
    );

  return (
    <CardContainer>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <IconWrapper type={type}>{icon}</IconWrapper>
      </CardHeader>
      <CardValue>
        {prefix}
        {Math.abs(value).toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
      </CardValue>
      {subtitle && <CardSubtitle>{subtitle}</CardSubtitle>}
    </CardContainer>
  );
};
