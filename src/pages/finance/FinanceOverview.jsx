import { Link } from 'react-router-dom';
import { Wallet, ArrowDownCircle, ArrowUpCircle, Landmark, TrendingUp, PiggyBank } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import StatCard from '../../components/common/StatCard';
import ChartCard from '../../components/charts/ChartCard';
import BarComparisonChart from '../../components/charts/BarComparisonChart';
import DonutChart from '../../components/charts/DonutChart';
import DataTable from '../../components/common/DataTable';
import { MONTHLY_SALES } from '../../data/mockData';
import { formatCurrency, formatDate } from '../../utils/format';
import { useData } from '../../context/DataContext';

export default function FinanceOverview() {
  const { income, expenses, payments, customers, suppliers } = useData();

  const totalIncome = income.reduce((s, i) => s + i.amount, 0);
  const totalExpense = expenses.reduce((s, e) => s + e.amount, 0);
  const receivable = customers.reduce((s, c) => s + c.totalDue, 0);
  const payable = suppliers.reduce((s, s2) => s + s2.totalDue, 0);
  const netProfit = totalIncome - totalExpense;
  const cashBalance = 1850000;
  const bankBalance = 4320000;

  const expenseByCategory = Object.values(
    expenses.reduce((acc, e) => {
      acc[e.category] = acc[e.category] || { name: e.category, value: 0 };
      acc[e.category].value += e.amount;
      return acc;
    }, {})
  );

  const recentTx = [...payments].slice(0, 6);
  const txColumns = [
    { key: 'date', header: 'Date', render: (r) => formatDate(r.date) },
    { key: 'party', header: 'Party' },
    { key: 'type', header: 'Type' },
    { key: 'amount', header: 'Amount', render: (r) => formatCurrency(r.amount) },
    { key: 'paymentMethod', header: 'Method' },
  ];

  return (
    <div>
      <PageHeader
        title="Finance Overview"
        subtitle="Company-wide financial snapshot"
        breadcrumb={[{ label: 'Finance' }]}
        actions={
          <>
            <Link to="/finance/income" className="btn-outline">Income</Link>
            <Link to="/finance/expenses" className="btn-outline">Expenses</Link>
            <Link to="/finance/payments" className="btn-primary">Payments</Link>
          </>
        }
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <StatCard title="Total Income" value={formatCurrency(totalIncome)} icon={ArrowDownCircle} accent="green" />
        <StatCard title="Total Expense" value={formatCurrency(totalExpense)} icon={ArrowUpCircle} accent="red" />
        <StatCard title="Cash Balance" value={formatCurrency(cashBalance)} icon={Wallet} accent="brand" />
        <StatCard title="Bank Balance" value={formatCurrency(bankBalance)} icon={Landmark} accent="navy" />
        <StatCard title="Receivable" value={formatCurrency(receivable)} icon={PiggyBank} accent="amber" />
        <StatCard title="Payable" value={formatCurrency(payable)} icon={PiggyBank} accent="red" />
        <StatCard title="Net Profit" value={formatCurrency(netProfit)} icon={TrendingUp} accent="green" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-6">
        <ChartCard title="Revenue vs Expense" subtitle="Monthly comparison (৳)" className="lg:col-span-2">
          <BarComparisonChart
            data={MONTHLY_SALES}
            xKey="month"
            series={[
              { key: 'sales', label: 'Revenue', color: '#2563eb' },
              { key: 'expense', label: 'Expense', color: '#f59e0b' },
            ]}
          />
        </ChartCard>
        <ChartCard title="Expense Breakdown" subtitle="By category">
          <DonutChart data={expenseByCategory} />
        </ChartCard>
      </div>

      <div className="card p-5">
        <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-4">Recent Transactions</h3>
        <DataTable columns={txColumns} data={recentTx} />
      </div>
    </div>
  );
}
