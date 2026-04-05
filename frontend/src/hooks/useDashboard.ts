'use client';

import { useQuery } from '@tanstack/react-query';
import { dashboardApi } from '@/lib/dashboard.api';

export const useDashboard = () => {
  const summary = useQuery({
    queryKey: ['dashboard', 'summary'],
    queryFn: dashboardApi.getSummary,
  });

  const trends = useQuery({
    queryKey: ['dashboard', 'trends'],
    queryFn: () => dashboardApi.getTrends(6),
  });

  const categoryBreakdown = useQuery({
    queryKey: ['dashboard', 'categoryBreakdown'],
    queryFn: dashboardApi.getCategoryBreakdown,
  });

  return {
    summary,
    trends,
    categoryBreakdown,
    isLoading: summary.isLoading || trends.isLoading || categoryBreakdown.isLoading,
    isError: summary.isError || trends.isError || categoryBreakdown.isError,
  };
};
