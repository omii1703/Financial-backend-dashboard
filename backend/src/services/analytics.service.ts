import prisma from '../utils/prisma';

export class AnalyticsService {
  async getDashboardSummary(userId: string, role: string) {
    const where: any = { deletedAt: null };

    // In a shared dashboard, everyone sees the total. 
    // If it was private, we would filter by userId. 
    // Given the role definitions, it works best as a collaborative/system-wide dashboard.
    // However, if we want to follow 'Viewer: can only view dashboard data', we allow it.
    
    const records = await prisma.record.findMany({
      where,
    });

    const [recentActivity, summaryStats] = await Promise.all([
      prisma.record.findMany({
        where,
        take: 5,
        orderBy: { date: 'desc' },
        include: { category: true },
      }),
      (async () => {
        const startOfMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
        const currentMonthRecords = records.filter(r => new Date(r.date) >= startOfMonth);

        const income = records
          .filter((r) => r.type === 'INCOME')
          .reduce((sum, r) => sum + r.amount, 0);

        const expenses = records
          .filter((r) => r.type === 'EXPENSE')
          .reduce((sum, r) => sum + r.amount, 0);

        const transfers = records
          .filter((r) => r.type === 'TRANSFER')
          .reduce((sum, r) => sum + r.amount, 0);

        const thisMonthIncome = currentMonthRecords
          .filter(r => r.type === 'INCOME')
          .reduce((sum, r) => sum + r.amount, 0);

        const thisMonthExpense = currentMonthRecords
          .filter(r => r.type === 'EXPENSE')
          .reduce((sum, r) => sum + r.amount, 0);

        const savingsRate = income > 0 ? ((income - expenses) / income) * 100 : 0;
        const healthScore = Math.max(0, Math.min(100, (savingsRate + 50))); // Adjusted score

        return {
          totalIncome: income,
          totalExpenses: expenses,
          totalTransfers: transfers,
          balance: income - expenses,
          thisMonthIncome,
          thisMonthExpense,
          recordCount: records.length,
          healthScore: Math.round(healthScore),
          savingsRate: Math.round(savingsRate),
        };
      })(),
    ]);

    return {
      ...summaryStats,
      recentActivity,
    };
  }

  async getTrends(userId: string, role: string, months: number = 6) {
    const where: any = {
      deletedAt: null,
      date: {
        gte: new Date(new Date().setMonth(new Date().getMonth() - months)),
      },
    };

    const records = await prisma.record.findMany({
      where,
      include: { category: true },
    });

    // Group by month and type
    const trends: any = {};

    records.forEach((record) => {
      const monthKey = record.date.toISOString().substring(0, 7);

      if (!trends[monthKey]) {
        trends[monthKey] = {
          month: monthKey,
          income: 0,
          expenses: 0,
          transfers: 0,
        };
      }

      if (record.type === 'INCOME') {
        trends[monthKey].income += record.amount;
      } else if (record.type === 'EXPENSE') {
        trends[monthKey].expenses += record.amount;
      } else {
        trends[monthKey].transfers += record.amount;
      }
    });

    return Object.values(trends).sort(
      (a: any, b: any) => new Date(a.month).getTime() - new Date(b.month).getTime()
    );
  }

  async getCategoryBreakdown(userId: string, role: string) {
    const records = await prisma.record.findMany({
      where: {
        deletedAt: null,
      },
      include: { category: true },
    });

    const breakdown: any = {};

    records.forEach((record) => {
      const categoryName = record.category.name;

      if (!breakdown[categoryName]) {
        breakdown[categoryName] = {
          category: categoryName,
          total: 0,
          count: 0,
        };
      }

      breakdown[categoryName].total += record.amount;
      breakdown[categoryName].count += 1;
    });

    return Object.values(breakdown);
  }
}

export const analyticsService = new AnalyticsService();
