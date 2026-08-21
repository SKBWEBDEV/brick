import { Factory, ShoppingCart, ShoppingBag, Wallet, Boxes, ArrowDownCircle, ArrowUpCircle, TrendingUp, AlertTriangle, Activity, Download } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import StatCard from '../../components/common/StatCard';
import ChartCard from '../../components/charts/ChartCard';
import AreaTrendChart from '../../components/charts/AreaTrendChart';
import BarComparisonChart from '../../components/charts/BarComparisonChart';
import LineTrendChart from '../../components/charts/LineTrendChart';
import { DASHBOARD_STATS, PRODUCTION_TREND_7D, MONTHLY_SALES, PROFIT_TREND, KILN_PRODUCTION_CHART, STOCK_ALERTS } from '../../data/mockData';
import { formatCurrency, formatNumber } from '../../utils/format';
import { useData } from '../../context/DataContext';
import toast from 'react-hot-toast';

const activityIconMap = {
  sale: { icon: ShoppingCart, color: 'text-brand-600 bg-brand-50 dark:bg-brand-500/10 dark:text-brand-400' },
  production: { icon: Factory, color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-500/10 dark:text-emerald-400' },
  purchase: { icon: ShoppingBag, color: 'text-amber-600 bg-amber-50 dark:bg-amber-500/10 dark:text-amber-400' },
  payment: { icon: Wallet, color: 'text-brand-600 bg-brand-50 dark:bg-brand-500/10 dark:text-brand-400' },
  transport: { icon: Activity, color: 'text-slate-600 bg-slate-100 dark:bg-navy-700 dark:text-slate-300' },
  expense: { icon: ArrowUpCircle, color: 'text-red-600 bg-red-50 dark:bg-red-500/10 dark:text-red-400' },
  stock: { icon: Boxes, color: 'text-slate-600 bg-slate-100 dark:bg-navy-700 dark:text-slate-300' },
  general: { icon: Activity, color: 'text-slate-600 bg-slate-100 dark:bg-navy-700 dark:text-slate-300' },
};

export default function Dashboard() {
  const { activities } = useData();

  return (
    <div>
      <PageHeader
        title="Dashboard"
        subtitle="Overview of your brick manufacturing business — Friday, 21 August 2026"
        actions={
          <button className="btn-outline" onClick={() => toast.success('Report exported (demo)')}>
            <Download size={15} /> Export Summary
          </button>
        }
      />

      {/* KPI Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 mb-6">
        <StatCard title="Total Production" value={`${formatNumber(DASHBOARD_STATS.totalProduction)} Bricks`} icon={Factory} accent="brand" trend="+8.2% vs last week" trendUp />
        <StatCard title="Total Sales" value={formatCurrency(DASHBOARD_STATS.totalSales)} icon={ShoppingCart} accent="green" trend="+5.4% vs last month" trendUp />
        <StatCard title="Total Purchase" value={formatCurrency(DASHBOARD_STATS.totalPurchase)} icon={ShoppingBag} accent="amber" trend="+2.1% vs last month" trendUp />
        <StatCard title="Total Expense" value={formatCurrency(DASHBOARD_STATS.totalExpense)} icon={ArrowUpCircle} accent="red" trend="-1.8% vs last month" trendUp={false} />
        <StatCard title="Current Stock" value={`${formatNumber(DASHBOARD_STATS.currentStock)} Bricks`} icon={Boxes} accent="navy" subtitle="Across 3 brick categories" />
        <StatCard title="Receivable" value={formatCurrency(DASHBOARD_STATS.receivable)} icon={ArrowDownCircle} accent="amber" subtitle="From 8 active customers" />
        <StatCard title="Payable" value={formatCurrency(DASHBOARD_STATS.payable)} icon={ArrowUpCircle} accent="red" subtitle="To 5 active suppliers" />
        <StatCard title="Net Profit" value={formatCurrency(DASHBOARD_STATS.netProfit)} icon={TrendingUp} accent="green" trend="+13.6% vs last month" trendUp />
      </div>

      {/* Charts row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-5">
        <ChartCard title="Production Overview" subtitle="Last 7 days — good vs damaged bricks" className="lg:col-span-2">
          <AreaTrendChart
            data={PRODUCTION_TREND_7D}
            xKey="day"
            series={[
              { key: 'good', label: 'Good Bricks', color: '#2563eb' },
              { key: 'damaged', label: 'Damaged Bricks', color: '#ef4444' },
            ]}
          />
        </ChartCard>
        <ChartCard title="Kiln Production" subtitle="Current batch output by kiln">
          <BarComparisonChart
            data={KILN_PRODUCTION_CHART}
            xKey="name"
            series={[{ key: 'production', label: 'Bricks', color: '#0ea5e9' }]}
          />
        </ChartCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-5">
        <ChartCard title="Sales Overview" subtitle="Monthly sales trend (৳)" className="lg:col-span-2">
          <BarComparisonChart
            data={MONTHLY_SALES}
            xKey="month"
            series={[{ key: 'sales', label: 'Sales', color: '#2563eb' }]}
          />
        </ChartCard>
        <ChartCard title="Profit Trend" subtitle="Monthly net profit (৳)">
          <LineTrendChart
            data={PROFIT_TREND}
            xKey="month"
            series={[{ key: 'profit', label: 'Profit', color: '#10b981' }]}
          />
        </ChartCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-6">
        <ChartCard title="Revenue vs Expense" subtitle="Monthly comparison (৳)" className="lg:col-span-3">
          <BarComparisonChart
            data={MONTHLY_SALES}
            xKey="month"
            series={[
              { key: 'sales', label: 'Revenue', color: '#2563eb' },
              { key: 'expense', label: 'Expense', color: '#f59e0b' },
            ]}
          />
        </ChartCard>
      </div>

      {/* Alerts + Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="card p-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="rounded-lg bg-amber-50 dark:bg-amber-500/10 p-2 text-amber-600 dark:text-amber-400">
              <AlertTriangle size={18} />
            </div>
            <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Stock Alerts</h3>
          </div>
          <div className="space-y-2.5">
            {STOCK_ALERTS.map((a) => (
              <div key={a.id} className={`flex items-center justify-between rounded-lg px-3.5 py-3 ${a.level === 'critical' ? 'bg-red-50 dark:bg-red-500/10' : 'bg-amber-50 dark:bg-amber-500/10'}`}>
                <span className={`text-sm font-medium ${a.level === 'critical' ? 'text-red-700 dark:text-red-400' : 'text-amber-700 dark:text-amber-400'}`}>{a.text}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full font-semibold uppercase ${a.level === 'critical' ? 'bg-red-100 text-red-700 dark:bg-red-500/20' : 'bg-amber-100 text-amber-700 dark:bg-amber-500/20'}`}>
                  {a.level}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="rounded-lg bg-brand-50 dark:bg-brand-500/10 p-2 text-brand-600 dark:text-brand-400">
              <Activity size={18} />
            </div>
            <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Recent Activities</h3>
          </div>
          <div className="space-y-3 max-h-[280px] overflow-y-auto scrollbar-thin pr-1">
            {activities.map((a) => {
              const cfg = activityIconMap[a.type] || activityIconMap.general;
              const Icon = cfg.icon;
              return (
                <div key={a.id} className="flex items-start gap-3">
                  <div className={`shrink-0 rounded-lg p-2 ${cfg.color}`}>
                    <Icon size={15} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm text-slate-700 dark:text-slate-200">{a.text}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{a.time}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
