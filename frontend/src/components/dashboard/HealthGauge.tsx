'use client';

import styled from 'styled-components';
import {
  RadialBarChart,
  RadialBar,
  ResponsiveContainer,
  PolarAngleAxis,
  Text
} from 'recharts';

const GaugeContainer = styled.div`
  background-color: ${({ theme }) => theme.colors.surfaceContainer};
  background-image: linear-gradient(135deg, rgba(242, 202, 80, 0.05) 0%, rgba(242, 202, 80, 0) 100%);
  border: 1px solid rgba(242, 202, 80, 0.05);
  border-radius: ${({ theme }) => theme.borderRadius['2xl']};
  padding: ${({ theme }) => theme.spacing['2xl']};
  box-shadow: ${({ theme }) => theme.shadow.lg};
  height: 350px;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  h3 {
    position: absolute;
    top: ${({ theme }) => theme.spacing['2xl']};
    left: ${({ theme }) => theme.spacing['2xl']};
    margin: 0;
    font-size: ${({ theme }) => theme.fontSize.sm};
    font-weight: ${({ theme }) => theme.fontWeight.semibold};
    color: ${({ theme }) => theme.colors.text.secondary};
    text-transform: uppercase;
    letter-spacing: 0.1em;
  }
`;

const ContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`;

const ScoreValue = styled.div`
  font-size: ${({ theme }) => theme.fontSize['4xl']};
  font-weight: ${({ theme }) => theme.fontWeight.extraBold};
  background: linear-gradient(135deg, #f2ca50 0%, #d4af37 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  text-shadow: 0 10px 20px rgba(242, 202, 80, 0.1);
  letter-spacing: -0.04em;
  margin-top: -20px;
`;

const ScoreLabel = styled.div`
  color: ${({ theme }) => theme.colors.text.secondary};
  font-size: ${({ theme }) => theme.fontSize.xs};
  text-transform: uppercase;
  letter-spacing: 0.2em;
  margin-top: -10px;
`;

const InfoGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${({ theme }) => theme.spacing.xl};
  margin-top: ${({ theme }) => theme.spacing.xl};
  width: 100%;
`;

const InfoItem = styled.div`
  text-align: center;
  
  .label {
    font-size: 0.65rem;
    color: ${({ theme }) => theme.colors.text.light};
    margin-bottom: 0.25rem;
    text-transform: uppercase;
  }
  
  .value {
    font-size: 1rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.text.primary};
  }
`;

interface HealthGaugeProps {
  score: number;
  savingsRate: number;
}

export const HealthGauge = ({ score, savingsRate }: HealthGaugeProps) => {
  const data = [{ value: score, fill: '#F2CA50' }];

  return (
    <GaugeContainer>
      <h3>Financial Health Score</h3>
      <ResponsiveContainer width="100%" height={220}>
        <RadialBarChart
          innerRadius="75%"
          outerRadius="100%"
          data={data}
          startAngle={220}
          endAngle={-40}
        >
          <PolarAngleAxis
            type="number"
            domain={[0, 100]}
            angleAxisId={0}
            tick={false}
          />
          <RadialBar
            background={{ fill: 'rgba(255,255,255,0.03)' }}
            dataKey="value"
            cornerRadius={10}
          />
        </RadialBarChart>
      </ResponsiveContainer>
      <ContentWrapper>
        <ScoreValue>{score}</ScoreValue>
        <ScoreLabel>Sovereign Index</ScoreLabel>
      </ContentWrapper>
      
      <InfoGrid>
        <InfoItem>
          <div className="label">Savings Rate</div>
          <div className="value">{savingsRate}%</div>
        </InfoItem>
        <InfoItem>
          <div className="label">Fiscal Resilience</div>
          <div className="value">{score > 70 ? 'Superior' : score > 40 ? 'Stable' : 'Vulnerable'}</div>
        </InfoItem>
      </InfoGrid>
    </GaugeContainer>
  );
};
