import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, Printer } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import FilterBar from '../../components/common/FilterBar';
import SearchBar from '../../components/common/SearchBar';
import DataTable from '../../components/common/DataTable';
import StatusBadge from '../../components/common/StatusBadge';
import { formatCurrency, formatDate } from '../../utils/format';
import { useData } from '../../context/DataContext';

export default function Invoices() {
  const { sales } = useData();
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  const filtered = useMemo(() => sales.filter((s) => `${s.invoice} ${s.customer}`.toLowerCase().includes(search.toLowerCase())), [sales, search]);

  const columns = [
    { key: 'invoice', header: 'Invoice #', render: (r) => <span className="font-semibold text-brand-600 dark:text-brand-400">{r.invoice}</span> },
    { key: 'customer', header: 'Customer' },
    { key: 'date', header: 'Date', render: (r) => formatDate(r.date) },
    { key: 'total', header: 'Amount', render: (r) => formatCurrency(r.total) },
    { key: 'due', header: 'Due', render: (r) => <span className={r.due > 0 ? 'text-red-500 font-medium' : ''}>{formatCurrency(r.due)}</span> },
    { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
    {
      key: 'actions', header: 'Actions', render: (r) => (
        <div className="flex items-center gap-1.5">
          <button onClick={() => navigate(`/sales/invoices/${r.id}`)} className="p-1.5 rounded-md text-slate-400 hover:text-brand-600 hover:bg-brand-50 dark:hover:bg-brand-500/10 transition"><Eye size={15} /></button>
          <button onClick={() => navigate(`/sales/invoices/${r.id}`)} className="p-1.5 rounded-md text-slate-400 hover:text-brand-600 hover:bg-brand-50 dark:hover:bg-brand-500/10 transition"><Printer size={15} /></button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <PageHeader title="Invoices" subtitle="All generated sales invoices" breadcrumb={[{ label: 'Sales', href: '/sales' }, { label: 'Invoices' }]} />
      <div className="card p-4 sm:p-5">
        <FilterBar className="mb-4">
          <SearchBar value={search} onChange={setSearch} placeholder="Search invoice or customer..." className="sm:w-72" />
          <span className="text-xs text-slate-400 sm:ml-auto">{filtered.length} invoices</span>
        </FilterBar>
        <DataTable columns={columns} data={filtered} />
      </div>
    </div>
  );
}
