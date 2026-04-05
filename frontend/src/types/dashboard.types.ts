export interface SummaryData {
  totalIncome: number;
  totalExpenses: number;
  totalTransfers: number;
  balance: number;
  thisMonthIncome: number;
  thisMonthExpense: number;
  recentActivity?: any[];
}

export interface TrendData {
  month: string;
  income: number;
  expenses: number;
}

export interface CategoryBreakdown {
  category: string;
  total: number;
  type: 'INCOME' | 'EXPENSE';
}

export interface DashboardData {
  summary: SummaryData;
  trends: TrendData[];
  categoryBreakdown: CategoryBreakdown[];
}
