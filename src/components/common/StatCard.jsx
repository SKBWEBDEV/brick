export default function StatCard({ title, value, icon: Icon, trend, trendUp, accent = 'brand', subtitle }) {
  const accentMap = {
    brand: 'bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-400',
    green: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400',
    amber: 'bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400',
    red: 'bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400',
    navy: 'bg-navy-100 text-navy-700 dark:bg-navy-700 dark:text-navy-200',
  };

  return (
    <div className="card p-4 sm:p-5 hover:shadow-soft transition-shadow duration-200">
      <div className="flex items-start justify-between">
        <div className="min-w-0">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400 truncate">{title}</p>
          <p className="mt-1.5 text-xl sm:text-2xl font-bold text-slate-800 dark:text-white truncate">{value}</p>
          {subtitle && <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">{subtitle}</p>}
          {trend && (
            <p className={`mt-2 text-xs font-medium ${trendUp ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-500 dark:text-red-400'}`}>
              {trend}
            </p>
          )}
        </div>
        {Icon && (
          <div className={`shrink-0 rounded-lg p-2.5 ${accentMap[accent]}`}>
            <Icon size={20} />
          </div>
        )}
      </div>
    </div>
  );
}
