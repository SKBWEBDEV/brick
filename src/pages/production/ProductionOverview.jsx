import { Link } from 'react-router-dom';
import { Plus, Factory, CheckCircle2, XCircle, Coins } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import StatCard from '../../components/common/StatCard';
import ChartCard from '../../components/charts/ChartCard';
import AreaTrendChart from '../../components/charts/AreaTrendChart';
import DataTable from '../../components/common/DataTable';
import StatusBadge from '../../components/common/StatusBadge';
import { PRODUCTION_TREND_7D } from '../../data/mockData';
import { formatCurrency, formatNumber, formatDate } from '../../utils/format';
import { useData } from '../../context/DataContext';

export default function ProductionOverview() {
  const { production } = useData();

  const today = production[0];
  const weekly = PRODUCTION_TREND_7D.reduce((s, d) => s + d.produced, 0);
  const monthly = production.reduce((s, p) => s + p.produced, 0);
  const totalGood = production.reduce((s, p) => s + p.good, 0);
  const totalDamaged = production.reduce((s, p) => s + p.damaged, 0);
  const totalCost = production.reduce((s, p) => s + p.cost, 0);

  const columns = [
    { key: 'date', header: 'Date', render: (r) => formatDate(r.date) },
    { key: 'batch', header: 'Batch' },
    { key: 'kiln', header: 'Kiln' },
    { key: 'brickType', header: 'Brick Type' },
    { key: 'produced', header: 'Production', render: (r) => formatNumber(r.produced) },
    { key: 'good', header: 'Good', render: (r) => formatNumber(r.good) },
    { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
  ];

  return (
    <div>
      <PageHeader
        title="Production Overview"
        subtitle="Monitor daily, weekly and monthly brick production"
        breadcrumb={[{ label: 'Production' }]}
        actions={
          <Link to="/production/add" className="btn-primary">
            <Plus size={16} /> Add Production
          </Link>
        }
      />

      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4 mb-6">
        <StatCard title="Today's Production" value={formatNumber(today?.produced || 0)} icon={Factory} accent="brand" subtitle="Bricks" />
        <StatCard title="Weekly Production" value={formatNumber(weekly)} icon={Factory} accent="brand" subtitle="Bricks" />
        <StatCard title="Monthly Production" value={formatNumber(monthly)} icon={Factory} accent="navy" subtitle="Bricks" />
        <StatCard title="Good Bricks" value={formatNumber(totalGood)} icon={CheckCircle2} accent="green" subtitle={`${((totalGood / monthly) * 100).toFixed(1)}% yield`} />
        <StatCard title="Damaged Bricks" value={formatNumber(totalDamaged)} icon={XCircle} accent="red" subtitle={`${((totalDamaged / monthly) * 100).toFixed(1)}% damage`} />
        <StatCard title="Production Cost" value={formatCurrency(totalCost)} icon={Coins} accent="amber" subtitle="This period" />
      </div>

      <ChartCard title="7-Day Production Trend" subtitle="Good vs damaged bricks output" className="mb-6">
        <AreaTrendChart
          data={PRODUCTION_TREND_7D}
          xKey="day"
          series={[
            { key: 'good', label: 'Good Bricks', color: '#2563eb' },
            { key: 'damaged', label: 'Damaged Bricks', color: '#ef4444' },
          ]}
        />
      </ChartCard>

      <div className="card p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Recent Production Batches</h3>
          <Link to="/production/history" className="text-xs font-medium text-brand-600 dark:text-brand-400 hover:underline">
            View Full History →
          </Link>
        </div>
        <DataTable columns={columns} data={production.slice(0, 6)} />
      </div>
    </div>
  );
}
