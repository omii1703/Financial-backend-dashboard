'use client';

import styled from 'styled-components';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  Cell
} from 'recharts';

const ChartContainer = styled.div`
  background-color: ${({ theme }) => theme.colors.surfaceContainer};
  background-image: linear-gradient(135deg, rgba(255, 255, 255, 0.03) 0%, rgba(255, 255, 255, 0) 100%);
  border: 1px solid rgba(242, 202, 80, 0.05);
  border-radius: ${({ theme }) => theme.borderRadius['2xl']};
  padding: ${({ theme }) => theme.spacing['2xl']};
  box-shadow: ${({ theme }) => theme.shadow.lg};
  height: 400px;
  position: relative;
  overflow: hidden;

  h3 {
    margin: 0 0 ${({ theme }) => theme.spacing.xl} 0;
    font-size: ${({ theme }) => theme.fontSize.sm};
    font-weight: ${({ theme }) => theme.fontWeight.semibold};
    color: ${({ theme }) => theme.colors.text.secondary};
    text-transform: uppercase;
    letter-spacing: 0.1em;
  }
`;

const CustomTooltip = styled.div`
  background: rgba(14, 14, 14, 0.9);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(242, 202, 80, 0.2);
  padding: ${({ theme }) => theme.spacing.md};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);

  .label {
    color: ${({ theme }) => theme.colors.text.secondary};
    font-size: 0.75rem;
    margin-bottom: 0.25rem;
  }

  .value {
    color: ${({ theme }) => theme.colors.primary};
    font-weight: 700;
    font-size: 1rem;
  }
`;

interface ComparisonChartProps {
  data: any[];
}

export const ComparisonChart = ({ data }: ComparisonChartProps) => {
  return (
    <ChartContainer>
      <h3>Monthly Income vs Expenses</h3>
      <ResponsiveContainer width="100%" height="90%">
        <BarChart
          data={data}
          margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
          barGap={8}
        >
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
            content={({ active, payload, label }) => {
              if (active && payload && payload.length) {
                return (
                  <CustomTooltip>
                    <p className="label">{label}</p>
                    {payload.map((p: any) => (
                      <div key={p.name} style={{ display: 'flex', justifyContent: 'space-between', gap: '20px' }}>
                        <span style={{ color: p.fill, fontSize: '0.75rem' }}>{p.name}:</span>
                        <span className="value">${p.value.toLocaleString()}</span>
                      </div>
                    ))}
                  </CustomTooltip>
                );
              }
              return null;
            }}
          />
          <Legend 
            verticalAlign="top" 
            align="right" 
            iconType="circle"
            wrapperStyle={{ paddingBottom: '20px', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '1px' }}
          />
          <Bar 
            name="Income" 
            dataKey="income" 
            fill="#F2CA50" 
            radius={[4, 4, 0, 0]} 
            barSize={20}
          />
          <Bar 
            name="Expenses" 
            dataKey="expenses" 
            fill="#EF4444" 
            radius={[4, 4, 0, 0]} 
            barSize={20}
          />
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
};
