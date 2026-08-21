import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Plus, Trash2, Download, ShoppingBag } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import StatCard from '../../components/common/StatCard';
import FilterBar from '../../components/common/FilterBar';
import SearchBar from '../../components/common/SearchBar';
import SelectInput from '../../components/common/SelectInput';
import DataTable from '../../components/common/DataTable';
import StatusBadge from '../../components/common/StatusBadge';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import { formatCurrency, formatDate } from '../../utils/format';
import { useData } from '../../context/DataContext';

const CATEGORIES = ['Coal', 'Raw Materials', 'Spare Parts', 'Fuel', 'Other'];

export default function Purchases() {
  const { purchases, deletePurchase } = useData();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [deleteRow, setDeleteRow] = useState(null);

  const filtered = useMemo(() => {
    return purchases.filter((p) => {
      const matchesSearch = `${p.invoice} ${p.supplier} ${p.product}`.toLowerCase().includes(search.toLowerCase());
      const matchesCat = !category || p.category === category;
      return matchesSearch && matchesCat;
    });
  }, [purchases, search, category]);

  const totalAmount = purchases.reduce((s, p) => s + p.total, 0);
  const totalDue = purchases.reduce((s, p) => s + p.due, 0);

  const columns = [
    { key: 'invoice', header: 'Invoice', render: (r) => <span className="font-semibold text-brand-600 dark:text-brand-400">{r.invoice}</span> },
    { key: 'supplier', header: 'Supplier' },
    { key: 'date', header: 'Date', render: (r) => formatDate(r.date) },
    { key: 'category', header: 'Category' },
    { key: 'total', header: 'Amount', render: (r) => formatCurrency(r.total) },
    { key: 'paid', header: 'Paid', render: (r) => formatCurrency(r.paid) },
    { key: 'due', header: 'Due', render: (r) => <span className={r.due > 0 ? 'text-red-500 font-medium' : ''}>{formatCurrency(r.due)}</span> },
    { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
    {
      key: 'actions', header: 'Actions', render: (r) => (
        <button onClick={() => setDeleteRow(r)} className="p-1.5 rounded-md text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10 transition"><Trash2 size={15} /></button>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="Purchase Management"
        subtitle="Track coal, raw materials, spare parts and fuel purchases"
        breadcrumb={[{ label: 'Purchases' }]}
        actions={
          <>
            <button className="btn-outline" onClick={() => toast.success('Exporting purchase report (demo)')}><Download size={15} /> Export</button>
            <Link to="/purchases/new" className="btn-primary"><Plus size={16} /> New Purchase</Link>
          </>
        }
      />

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
        <StatCard title="Total Purchase Value" value={formatCurrency(totalAmount)} icon={ShoppingBag} accent="brand" />
        <StatCard title="Total Payable" value={formatCurrency(totalDue)} icon={ShoppingBag} accent="red" />
        <StatCard title="Purchase Records" value={purchases.length} icon={ShoppingBag} accent="navy" />
      </div>

      <div className="card p-4 sm:p-5">
        <FilterBar className="mb-4">
          <SearchBar value={search} onChange={setSearch} placeholder="Search invoice, supplier, product..." className="sm:w-72" />
          <SelectInput options={CATEGORIES} value={category} onChange={(e) => setCategory(e.target.value)} placeholder="All Categories" className="sm:w-48" />
          <span className="text-xs text-slate-400 sm:ml-auto">{filtered.length} purchases</span>
        </FilterBar>
        <DataTable columns={columns} data={filtered} />
      </div>

      <ConfirmDialog
        open={!!deleteRow}
        onClose={() => setDeleteRow(null)}
        onConfirm={() => {
          deletePurchase(deleteRow.id);
          toast.success(`Purchase ${deleteRow.invoice} deleted`);
        }}
        message={`Are you sure you want to delete purchase ${deleteRow?.invoice}?`}
      />
    </div>
  );
}
