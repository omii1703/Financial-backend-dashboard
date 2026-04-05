'use client';

import styled from 'styled-components';
import { SummaryCard } from '@/components/dashboard/SummaryCard';
import { TrendChart } from '@/components/dashboard/TrendChart';
import { CategoryBreakdownComponent } from '@/components/dashboard/CategoryBreakdown';
import { RecentActivity } from '@/components/dashboard/RecentActivity';
import { useDashboard } from '@/hooks/useDashboard';
import { Spinner } from '@/components/ui/Spinner';

import { ComparisonChart } from '@/components/dashboard/ComparisonChart';
import { HealthGauge } from '@/components/dashboard/HealthGauge';
import { QuickActions } from '@/components/dashboard/QuickActions';

const PageTitle = styled.h1`
  font-size: ${({ theme }) => theme.fontSize['2xl']};
  font-weight: ${({ theme }) => theme.fontWeight.extraBold};
  margin-bottom: ${({ theme }) => theme.spacing['2xl']};
  color: ${({ theme }) => theme.colors.text.primary};
  letter-spacing: -0.01em;
`;

const MainGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: ${({ theme }) => theme.spacing.lg};
`;

const SummaryColumn = styled.div`
  grid-column: span 8;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.lg};

  @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
    grid-column: span 12;
  }
`;

const AnalysisColumn = styled.div`
  grid-column: span 4;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.lg};

  @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
    grid-column: span 12;
  }
`;

const SummaryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: ${({ theme }) => theme.spacing.lg};
`;

const ChartsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: ${({ theme }) => theme.spacing.lg};

  @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
    grid-template-columns: 1fr;
  }
`;

export default function DashboardPage() {
  const { summary, trends, categoryBreakdown, isLoading, isError } = useDashboard();

  if (isLoading) {
    return <Spinner fullPage />;
  }

  if (isError) {
    return (
      <div style={{ textAlign: 'center', padding: '2rem', color: '#ef4444' }}>
        Error loading dashboard data
      </div>
    );
  }

  const summaryData = summary.data;
  const trendData = trends.data || [];
  const categoryData = categoryBreakdown.data || [];

  return (
    <>
      <PageTitle>Financial Oversight</PageTitle>

      <QuickActions />

      <MainGrid>
        <SummaryColumn>
          <SummaryGrid>
            <SummaryCard
              title="Total Income"
              value={summaryData?.totalIncome || 0}
              type="income"
              subtitle={`This month: $${(summaryData?.thisMonthIncome || 0).toLocaleString()}`}
            />
            <SummaryCard
              title="Total Expenses"
              value={summaryData?.totalExpenses || 0}
              type="expense"
              subtitle={`This month: $${(summaryData?.thisMonthExpense || 0).toLocaleString()}`}
            />
            <SummaryCard
              title="Net Balance"
              value={summaryData?.balance || 0}
              type="balance"
              subtitle="Total liquidity"
            />
          </SummaryGrid>

          <ChartsGrid>
            <TrendChart data={trendData} />
            <ComparisonChart data={trendData} />
          </ChartsGrid>

          <RecentActivity records={summaryData?.recentActivity || []} />
        </SummaryColumn>

        <AnalysisColumn>
          <HealthGauge 
            score={summaryData?.healthScore || 0} 
            savingsRate={summaryData?.savingsRate || 0}
          />
          <CategoryBreakdownComponent data={categoryData} />
        </AnalysisColumn>
      </MainGrid>
    </>
  );
}
