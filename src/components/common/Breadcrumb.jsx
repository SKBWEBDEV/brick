import { ChevronRight, Home } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Breadcrumb({ items = [] }) {
  return (
    <nav className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-2">
      <Link to="/dashboard" className="flex items-center hover:text-brand-600 dark:hover:text-brand-400 transition">
        <Home size={13} />
      </Link>
      {items.map((item, idx) => (
        <span key={idx} className="flex items-center gap-1.5">
          <ChevronRight size={12} />
          {item.href && idx !== items.length - 1 ? (
            <Link to={item.href} className="hover:text-brand-600 dark:hover:text-brand-400 transition">
              {item.label}
            </Link>
          ) : (
            <span className="text-slate-700 dark:text-slate-200 font-medium">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
