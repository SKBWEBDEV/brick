import { Inbox } from 'lucide-react';

export default function EmptyState({ message = 'No data available', icon: Icon = Inbox }) {
  return (
    <div className="flex flex-col items-center justify-center py-14 text-center">
      <div className="rounded-full bg-slate-100 dark:bg-navy-700 p-4 mb-3">
        <Icon size={28} className="text-slate-400 dark:text-slate-500" />
      </div>
      <p className="text-sm text-slate-500 dark:text-slate-400">{message}</p>
    </div>
  );
}
