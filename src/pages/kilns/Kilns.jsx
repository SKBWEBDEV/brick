import { Link } from 'react-router-dom';
import { Flame, MapPin, Gauge, Package } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import StatusBadge from '../../components/common/StatusBadge';
import StatCard from '../../components/common/StatCard';
import { formatNumber } from '../../utils/format';
import { useData } from '../../context/DataContext';

export default function Kilns() {
  const { kilns } = useData();
  const running = kilns.filter((k) => k.status === 'Running' || k.status === 'Active').length;
  const totalProduction = kilns.reduce((s, k) => s + k.production, 0);
  const totalCapacity = kilns.reduce((s, k) => s + k.capacity, 0);

  return (
    <div>
      <PageHeader title="Kiln Management" subtitle="Monitor kiln status, production and maintenance" breadcrumb={[{ label: 'Kilns' }]} />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <StatCard title="Total Kilns" value={kilns.length} icon={Flame} accent="brand" />
        <StatCard title="Currently Running" value={running} icon={Gauge} accent="green" />
        <StatCard title="Current Batch Output" value={formatNumber(totalProduction)} icon={Package} accent="navy" subtitle="Bricks" />
        <StatCard title="Total Capacity" value={formatNumber(totalCapacity)} icon={Package} accent="amber" subtitle="Bricks / batch" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {kilns.map((k) => {
          const utilization = k.capacity ? Math.min((k.production / k.capacity) * 100, 100) : 0;
          return (
            <Link key={k.id} to={`/kilns/${k.id}`} className="card p-5 hover:shadow-soft hover:-translate-y-0.5 transition-all duration-200 group">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="grid place-items-center h-11 w-11 rounded-lg bg-brand-50 dark:bg-brand-500/10 text-brand-600 dark:text-brand-400 group-hover:bg-brand-600 group-hover:text-white transition">
                    <Flame size={20} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-800 dark:text-white">{k.name}</h3>
                    <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5"><MapPin size={11} /> {k.location}</p>
                  </div>
                </div>
                <StatusBadge status={k.status} />
              </div>

              <div className="grid grid-cols-2 gap-3 mb-4">
                <MiniStat label="Current Batch" value={k.currentBatch} />
                <MiniStat label="Capacity" value={formatNumber(k.capacity)} />
                <MiniStat label="Production" value={formatNumber(k.production)} />
                <MiniStat label="Coal Used" value={`${k.coalUsed} T`} />
              </div>

              <div>
                <div className="flex items-center justify-between text-xs text-slate-400 mb-1.5">
                  <span>Batch Utilization</span>
                  <span className="font-semibold text-slate-600 dark:text-slate-300">{utilization.toFixed(0)}%</span>
                </div>
                <div className="h-2 rounded-full bg-slate-100 dark:bg-navy-700 overflow-hidden">
                  <div
                    className={`h-full rounded-full ${utilization > 70 ? 'bg-emerald-500' : utilization > 30 ? 'bg-amber-500' : 'bg-slate-300'}`}
                    style={{ width: `${utilization}%` }}
                  />
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

function MiniStat({ label, value }) {
  return (
    <div>
      <p className="text-[11px] text-slate-400">{label}</p>
      <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">{value}</p>
    </div>
  );
}
