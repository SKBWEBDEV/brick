import { useMemo, useState } from 'react';
import { TrendingUp, TrendingDown, DollarSign } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import StatCard from '../../components/common/StatCard';
import ChartCard from '../../components/charts/ChartCard';
import BarComparisonChart from '../../components/charts/BarComparisonChart';
import LineTrendChart from '../../components/charts/LineTrendChart';
import { MONTHLY_SALES, PROFIT_TREND } from '../../data/mockData';
import { formatCurrency } from '../../utils/format';
import { useData } from '../../context/DataContext';

const FILTERS = ['Daily', 'Monthly', 'Yearly'];

export default function ProfitLoss() {
  const { sales, purchases, expenses, production } = useData();
  const [filter, setFilter] = useState('Monthly');

  const totals = useMemo(() => {
    const totalSales = sales.reduce((s, r) => s + r.total, 0);
    const productionCost = production.reduce((s, r) => s + r.cost, 0);
    const transportCost = expenses.filter((e) => e.category === 'Transport').reduce((s, e) => s + e.amount, 0)
      + sales.reduce((s, r) => s + r.transport, 0);
    const salary = expenses.filter((e) => e.category === 'Salary' || e.category === 'Labour').reduce((s, e) => s + e.amount, 0);
    const maintenance = expenses.filter((e) => e.category === 'Maintenance').reduce((s, e) => s + e.amount, 0);
    const otherExpenses = expenses
      .filter((e) => !['Transport', 'Salary', 'Labour', 'Maintenance', 'Coal'].includes(e.category))
      .reduce((s, e) => s + e.amount, 0);
    const coalCost = expenses.filter((e) => e.category === 'Coal').reduce((s, e) => s + e.amount, 0);

    const grossProfit = totalSales - productionCost;
    const netProfit = totalSales - productionCost - transportCost - salary - maintenance - otherExpenses - coalCost;

    return { totalSales, productionCost, transportCost, salary, maintenance, otherExpenses, coalCost, grossProfit, netProfit };
  }, [sales, expenses, production]);

  const rows = [
    { label: 'Total Sales (Revenue)', value: totals.totalSales, positive: true },
    { label: 'Production Cost', value: -totals.productionCost },
    { label: 'Transport Cost', value: -totals.transportCost },
    { label: 'Salary & Labour', value: -totals.salary },
    { label: 'Coal Cost', value: -totals.coalCost },
    { label: 'Maintenance', value: -totals.maintenance },
    { label: 'Other Expenses', value: -totals.otherExpenses },
  ];

  return (
    <div>
      <PageHeader
        title="Profit & Loss"
        subtitle="Net Profit = Total Sales − Production Cost − Transport Cost − Other Expenses"
        breadcrumb={[{ label: 'Profit & Loss' }]}
        actions={
          <div className="flex rounded-lg border border-slate-200 dark:border-navy-600 overflow-hidden">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3.5 py-2 text-sm font-medium transition ${filter === f ? 'bg-brand-600 text-white' : 'bg-white dark:bg-navy-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-navy-700'}`}
              >
                {f}
              </button>
            ))}
          </div>
        }
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <StatCard title="Total Sales" value={formatCurrency(totals.totalSales)} icon={DollarSign} accent="brand" />
        <StatCard title="Total Costs" value={formatCurrency(totals.totalSales - totals.netProfit)} icon={TrendingDown} accent="red" />
        <StatCard title="Gross Profit" value={formatCurrency(totals.grossProfit)} icon={TrendingUp} accent="amber" />
        <StatCard title="Net Profit" value={formatCurrency(totals.netProfit)} icon={TrendingUp} accent="green" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-6">
        <ChartCard title="Revenue & Expense Trend" subtitle={`${filter} view (৳)`} className="lg:col-span-2">
          <BarComparisonChart
            data={MONTHLY_SALES}
            xKey="month"
            series={[
              { key: 'sales', label: 'Revenue', color: '#2563eb' },
              { key: 'expense', label: 'Expense', color: '#f59e0b' },
            ]}
          />
        </ChartCard>
        <ChartCard title="Profit Trend" subtitle={`${filter} net profit (৳)`}>
          <LineTrendChart data={PROFIT_TREND} xKey="month" series={[{ key: 'profit', label: 'Profit', color: '#10b981' }]} />
        </ChartCard>
      </div>

      <div className="card p-5 max-w-2xl">
        <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-4">P&L Statement</h3>
        <div className="divide-y divide-slate-100 dark:divide-navy-700">
          {rows.map((r) => (
            <div key={r.label} className="flex items-center justify-between py-2.5 text-sm">
              <span className="text-slate-500 dark:text-slate-400">{r.label}</span>
              <span className={`font-medium ${r.value < 0 ? 'text-red-500' : 'text-slate-800 dark:text-white'}`}>
                {r.value < 0 ? `- ${formatCurrency(Math.abs(r.value))}` : formatCurrency(r.value)}
              </span>
            </div>
          ))}
          <div className="flex items-center justify-between py-3 text-sm">
            <span className="font-semibold text-slate-700 dark:text-slate-200">Gross Profit</span>
            <span className="font-bold text-slate-800 dark:text-white">{formatCurrency(totals.grossProfit)}</span>
          </div>
          <div className="flex items-center justify-between py-3">
            <span className="font-bold text-slate-800 dark:text-white">Net Profit</span>
            <span className="font-extrabold text-lg text-emerald-600 dark:text-emerald-400">{formatCurrency(totals.netProfit)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
