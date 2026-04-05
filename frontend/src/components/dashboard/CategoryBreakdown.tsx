'use client';

import styled from 'styled-components';
import { PieChart, Pie, Cell, Legend, Tooltip, ResponsiveContainer } from 'recharts';
import { CategoryBreakdown } from '@/types';

const ChartContainer = styled.div`
  background-color: ${({ theme }) => theme.colors.surfaceContainer};
  background-image: linear-gradient(135deg, rgba(255, 255, 255, 0.03) 0%, rgba(255, 255, 255, 0) 100%);
  border: 1px solid rgba(242, 202, 80, 0.05);
  border-radius: ${({ theme }) => theme.borderRadius['2xl']};
  padding: ${({ theme }) => theme.spacing['2xl']};
  box-shadow: ${({ theme }) => theme.shadow.lg};

  h3 {
    margin: 0 0 ${({ theme }) => theme.spacing.xl} 0;
    font-size: ${({ theme }) => theme.fontSize.sm};
    font-weight: ${({ theme }) => theme.fontWeight.semibold};
    color: ${({ theme }) => theme.colors.text.secondary};
    text-transform: uppercase;
    letter-spacing: 0.1em;
  }
`;

const COLORS = {
  INCOME: ['#F2CA50', '#D4AF37', '#B8860B'],
  EXPENSE: ['#EF4444', '#DC2626', '#B91C1C'],
};

interface CategoryBreakdownProps {
  data: CategoryBreakdown[];
}

export const CategoryBreakdownComponent = ({ data }: CategoryBreakdownProps) => {
  if (!data || data.length === 0) {
    return (
      <ChartContainer>
        <h3>Asset Allocation</h3>
        <div style={{ textAlign: 'center', padding: '2rem', color: '#9ca3af' }}>No data available</div>
      </ChartContainer>
    );
  }

  const incomeData = data.filter((item) => item.type === 'INCOME');
  const expenseData = data.filter((item) => item.type === 'EXPENSE');

  return (
    <ChartContainer>
      <h3>Capital Distribution</h3>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem' }}>
        <div>
          <h4 style={{ margin: '0 0 1rem 0', color: '#D4AF37', fontSize: '0.65rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            Income Inflow
          </h4>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={incomeData}
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="total"
                stroke="none"
              >
                {incomeData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS.INCOME[index % COLORS.INCOME.length]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ background: '#0e0e0e', border: '1px solid rgba(242,202,80,0.2)', borderRadius: '8px', fontSize: '10px' }}
                itemStyle={{ color: '#F2CA50' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div>
          <h4 style={{ margin: '0 0 1rem 0', color: '#EF4444', fontSize: '0.65rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            Expenditure Outflow
          </h4>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={expenseData}
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="total"
                stroke="none"
              >
                {expenseData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS.EXPENSE[index % COLORS.EXPENSE.length]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ background: '#0e0e0e', border: '1px solid rgba(239,68,68,0.2)', borderRadius: '8px', fontSize: '10px' }}
                itemStyle={{ color: '#EF4444' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </ChartContainer>
  );
};
