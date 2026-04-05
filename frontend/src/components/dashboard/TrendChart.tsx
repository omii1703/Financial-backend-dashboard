'use client';

import styled from 'styled-components';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendData } from '@/types';

interface TrendChartProps {
  data: TrendData[];
}

const ChartContainer = styled.div`
  background-color: ${({ theme }) => theme.colors.surfaceContainer};
  background-image: linear-gradient(135deg, rgba(255, 255, 255, 0.03) 0%, rgba(255, 255, 255, 0) 100%);
  border: 1px solid rgba(242, 202, 80, 0.05);
  border-radius: ${({ theme }) => theme.borderRadius['2xl']};
  padding: ${({ theme }) => theme.spacing['2xl']};
  box-shadow: ${({ theme }) => theme.shadow.lg};
  height: 400px;

  h3 {
    margin: 0 0 ${({ theme }) => theme.spacing.xl} 0;
    font-size: ${({ theme }) => theme.fontSize.sm};
    font-weight: ${({ theme }) => theme.fontWeight.semibold};
    color: ${({ theme }) => theme.colors.text.secondary};
    text-transform: uppercase;
    letter-spacing: 0.1em;
  }
`;

export const TrendChart = ({ data }: TrendChartProps) => {
  if (!data || data.length === 0) {
    return (
      <ChartContainer>
        <h3>Net Cash Flow</h3>
        <div style={{ textAlign: 'center', padding: '2rem', color: '#9ca3af' }}>No data available</div>
      </ChartContainer>
    );
  }

  return (
    <ChartContainer>
      <h3>Net Cash Flow Pulse</h3>
      <ResponsiveContainer width="100%" height="90%">
        <LineChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.05)" vertical={false} />
          <XAxis 
            dataKey="month" 
            axisLine={false}
            tickLine={false}
            tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 10 }}
            dy={10}
          />
          <YAxis 
            axisLine={false}
            tickLine={false}
            tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 10 }}
          />
          <Tooltip 
            contentStyle={{ background: '#0e0e0e', border: '1px solid rgba(242,202,80,0.2)', borderRadius: '8px' }}
            itemStyle={{ color: '#f2ca50' }}
          />
          <Line 
            type="monotone" 
            dataKey="income" 
            stroke="#F2CA50" 
            strokeWidth={3} 
            dot={{ r: 4, fill: '#F2CA50', strokeWidth: 2, stroke: '#0e0e0e' }}
            activeDot={{ r: 6, strokeWidth: 0 }}
          />
          <Line 
            type="monotone" 
            dataKey="expenses" 
            stroke="#EF4444" 
            strokeWidth={2} 
            strokeDasharray="5 5"
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
};
