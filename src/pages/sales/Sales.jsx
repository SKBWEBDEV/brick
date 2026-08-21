import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Plus, Eye, Trash2, Download, ShoppingCart, CheckCircle2, Clock3, AlertCircle } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import StatCard from '../../components/common/StatCard';
import FilterBar from '../../components/common/FilterBar';
import SearchBar from '../../components/common/SearchBar';
import SelectInput from '../../components/common/SelectInput';
import DataTable from '../../components/common/DataTable';
import StatusBadge from '../../components/common/StatusBadge';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import { formatCurrency, formatDate, formatNumber } from '../../utils/format';
import { useData } from '../../context/DataContext';
import { useNavigate } from 'react-router-dom';

const STATUSES = ['Paid', 'Partial', 'Due', 'Cancelled'];

export default function Sales() {
  const { sales, deleteSale } = useData();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [deleteRow, setDeleteRow] = useState(null);

  const filtered = useMemo(() => {
    return sales.filter((s) => {
      const matchesSearch = `${s.invoice} ${s.customer}`.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = !status || s.status === status;
      return matchesSearch && matchesStatus;
    });
  }, [sales, search, status]);

  const todaySales = sales.filter((s) => s.date === '2026-08-20').reduce((sum, s) => sum + s.total, 0);
  const monthlySales = sales.reduce((sum, s) => sum + s.total, 0);
  const paidCount = sales.filter((s) => s.status === 'Paid').length;
  const partialCount = sales.filter((s) => s.status === 'Partial').length;
  const dueCount = sales.filter((s) => s.status === 'Due').length;

  const columns = [
    { key: 'invoice', header: 'Invoice', render: (r) => <span className="font-semibold text-brand-600 dark:text-brand-400">{r.invoice}</span> },
    { key: 'customer', header: 'Customer' },
    { key: 'date', header: 'Date', render: (r) => formatDate(r.date) },
    { key: 'quantity', header: 'Quantity', render: (r) => formatNumber(r.quantity) },
    { key: 'total', header: 'Total', render: (r) => formatCurrency(r.total) },
    { key: 'paid', header: 'Paid', render: (r) => formatCurrency(r.paid) },
    { key: 'due', header: 'Due', render: (r) => <span className={r.due > 0 ? 'text-red-500 font-medium' : ''}>{formatCurrency(r.due)}</span> },
    { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
    {
      key: 'actions', header: 'Actions', render: (r) => (
        <div className="flex items-center gap-1.5">
          <button onClick={() => navigate(`/sales/invoices/${r.id}`)} className="p-1.5 rounded-md text-slate-400 hover:text-brand-600 hover:bg-brand-50 dark:hover:bg-brand-500/10 transition"><Eye size={15} /></button>
          <button onClick={() => setDeleteRow(r)} className="p-1.5 rounded-md text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10 transition"><Trash2 size={15} /></button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="Sales History"
        subtitle="Track all brick sales and payment statuses"
        breadcrumb={[{ label: 'Sales' }]}
        actions={
          <>
            <button className="btn-outline" onClick={() => toast.success('Exporting sales report (demo)')}><Download size={15} /> Export</button>
            <Link to="/sales/new" className="btn-primary"><Plus size={16} /> New Sale</Link>
          </>
        }
      />

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
        <StatCard title="Today's Sales" value={formatCurrency(todaySales)} icon={ShoppingCart} accent="brand" />
        <StatCard title="Monthly Sales" value={formatCurrency(monthlySales)} icon={ShoppingCart} accent="navy" />
        <StatCard title="Paid" value={paidCount} icon={CheckCircle2} accent="green" subtitle="Invoices" />
        <StatCard title="Partial" value={partialCount} icon={Clock3} accent="amber" subtitle="Invoices" />
        <StatCard title="Due" value={dueCount} icon={AlertCircle} accent="red" subtitle="Invoices" />
      </div>

      <div className="card p-4 sm:p-5">
        <FilterBar className="mb-4">
          <SearchBar value={search} onChange={setSearch} placeholder="Search invoice or customer..." className="sm:w-72" />
          <SelectInput options={STATUSES} value={status} onChange={(e) => setStatus(e.target.value)} placeholder="All Status" className="sm:w-44" />
          <span className="text-xs text-slate-400 sm:ml-auto">{filtered.length} sales</span>
        </FilterBar>
        <DataTable columns={columns} data={filtered} />
      </div>

      <ConfirmDialog
        open={!!deleteRow}
        onClose={() => setDeleteRow(null)}
        onConfirm={() => {
          deleteSale(deleteRow.id);
          toast.success(`Sale ${deleteRow.invoice} deleted`);
        }}
        message={`Are you sure you want to delete sale ${deleteRow?.invoice}?`}
      />
    </div>
  );
}
