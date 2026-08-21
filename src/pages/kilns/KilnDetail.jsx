import { useParams, Link, Navigate } from 'react-router-dom';
import { Factory, CheckCircle2, XCircle, Coins, Wrench } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import StatCard from '../../components/common/StatCard';
import ChartCard from '../../components/charts/ChartCard';
import BarComparisonChart from '../../components/charts/BarComparisonChart';
import DataTable from '../../components/common/DataTable';
import StatusBadge from '../../components/common/StatusBadge';
import { KILN_BATCH_HISTORY } from '../../data/mockData';
import { formatCurrency, formatNumber, formatDate } from '../../utils/format';
import { useData } from '../../context/DataContext';

export default function KilnDetail() {
  const { id } = useParams();
  const { kilns } = useData();
  const kiln = kilns.find((k) => k.id === id);

  if (!kiln) return <Navigate to="/kilns" replace />;

  const batches = KILN_BATCH_HISTORY.filter((b) => b.kiln === kiln.name);

  const columns = [
    { key: 'date', header: 'Date', render: (r) => formatDate(r.date) },
    { key: 'batch', header: 'Batch' },
    { key: 'produced', header: 'Produced', render: (r) => formatNumber(r.produced) },
    { key: 'good', header: 'Good', render: (r) => formatNumber(r.good) },
    { key: 'damaged', header: 'Damaged', render: (r) => formatNumber(r.damaged) },
    { key: 'coal', header: 'Coal Used', render: (r) => `${r.coal} T` },
  ];

  return (
    <div>
      <PageHeader
        title={kiln.name}
        subtitle={kiln.location}
        breadcrumb={[{ label: 'Kilns', href: '/kilns' }, { label: kiln.name }]}
        actions={<StatusBadge status={kiln.status} />}
      />

      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4 mb-6">
        <StatCard title="Lifetime Production" value={formatNumber(kiln.totalProductionLifetime)} icon={Factory} accent="brand" subtitle="Bricks" />
        <StatCard title="Current Batch" value={formatNumber(kiln.production)} icon={Factory} accent="navy" subtitle={kiln.currentBatch} />
        <StatCard title="Coal Consumption" value={`${kiln.coalUsed} T`} icon={Factory} accent="amber" subtitle="This batch" />
        <StatCard title="Good Bricks" value={formatNumber(kiln.goodBricks)} icon={CheckCircle2} accent="green" subtitle="Lifetime" />
        <StatCard title="Damaged Bricks" value={formatNumber(kiln.damagedBricks)} icon={XCircle} accent="red" subtitle="Lifetime" />
        <StatCard title="Production Cost" value={formatCurrency(kiln.productionCost)} icon={Coins} accent="navy" subtitle="Lifetime" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-6">
        <ChartCard title="Batch-wise Production" subtitle="Good vs damaged bricks per batch" className="lg:col-span-2">
          <BarComparisonChart
            data={batches.map((b) => ({ name: b.batch.replace('B-2026-', 'B'), good: b.good, damaged: b.damaged }))}
            xKey="name"
            series={[
              { key: 'good', label: 'Good', color: '#2563eb' },
              { key: 'damaged', label: 'Damaged', color: '#ef4444' },
            ]}
            stacked
          />
        </ChartCard>
        <div className="card p-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="rounded-lg bg-amber-50 dark:bg-amber-500/10 p-2 text-amber-600 dark:text-amber-400">
              <Wrench size={18} />
            </div>
            <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Maintenance Status</h3>
          </div>
          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-slate-500 dark:text-slate-400">Status</span>
              <StatusBadge status={kiln.maintenanceStatus} />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500 dark:text-slate-400">Last Maintenance</span>
              <span className="font-medium text-slate-700 dark:text-slate-200">{formatDate(kiln.lastMaintenance)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500 dark:text-slate-400">Capacity</span>
              <span className="font-medium text-slate-700 dark:text-slate-200">{formatNumber(kiln.capacity)} Bricks</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500 dark:text-slate-400">Damage Rate</span>
              <span className="font-medium text-slate-700 dark:text-slate-200">{((kiln.damagedBricks / kiln.totalProductionLifetime) * 100).toFixed(2)}%</span>
            </div>
          </div>
        </div>
      </div>

      <div className="card p-5">
        <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-4">Batch History</h3>
        <DataTable columns={columns} data={batches} keyField="batch" emptyMessage="No batch history for this kiln yet" />
      </div>

      <div className="mt-4">
        <Link to="/kilns" className="text-sm text-brand-600 dark:text-brand-400 hover:underline">← Back to all kilns</Link>
      </div>
    </div>
  );
}
