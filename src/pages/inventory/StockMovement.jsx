import { useMemo, useState } from 'react';
import PageHeader from '../../components/common/PageHeader';
import FilterBar from '../../components/common/FilterBar';
import SearchBar from '../../components/common/SearchBar';
import SelectInput from '../../components/common/SelectInput';
import DataTable from '../../components/common/DataTable';
import { formatDate, formatNumber } from '../../utils/format';
import { useData } from '../../context/DataContext';

const TYPES = ['Purchase', 'Production', 'Sale', 'Damage', 'Adjustment', 'Usage'];

const typeColor = {
  Purchase: 'text-emerald-600 dark:text-emerald-400',
  Production: 'text-brand-600 dark:text-brand-400',
  Sale: 'text-amber-600 dark:text-amber-400',
  Damage: 'text-red-600 dark:text-red-400',
  Adjustment: 'text-slate-600 dark:text-slate-300',
  Usage: 'text-red-500 dark:text-red-400',
};

export default function StockMovement() {
  const { movements } = useData();
  const [search, setSearch] = useState('');
  const [type, setType] = useState('');

  const filtered = useMemo(() => {
    return movements.filter((m) => {
      const matchesSearch = `${m.item} ${m.reference}`.toLowerCase().includes(search.toLowerCase());
      const matchesType = !type || m.type === type;
      return matchesSearch && matchesType;
    });
  }, [movements, search, type]);

  const columns = [
    { key: 'date', header: 'Date', render: (r) => formatDate(r.date) },
    { key: 'item', header: 'Item' },
    { key: 'type', header: 'Type', render: (r) => <span className={`font-medium ${typeColor[r.type]}`}>{r.type}</span> },
    { key: 'quantity', header: 'Quantity', render: (r) => <span className={r.quantity < 0 ? 'text-red-500' : 'text-emerald-600 dark:text-emerald-400'}>{r.quantity > 0 ? '+' : ''}{formatNumber(r.quantity)}</span> },
    { key: 'reference', header: 'Reference' },
    { key: 'balance', header: 'Balance', render: (r) => <span className="font-semibold">{formatNumber(r.balance)}</span> },
  ];

  return (
    <div>
      <PageHeader title="Stock Movement" subtitle="Full ledger of inventory in/out transactions" breadcrumb={[{ label: 'Inventory', href: '/inventory' }, { label: 'Stock Movement' }]} />

      <div className="card p-4 sm:p-5">
        <FilterBar className="mb-4">
          <SearchBar value={search} onChange={setSearch} placeholder="Search by item or reference..." className="sm:w-72" />
          <SelectInput options={TYPES} value={type} onChange={(e) => setType(e.target.value)} placeholder="All Types" className="sm:w-48" />
          <span className="text-xs text-slate-400 sm:ml-auto">{filtered.length} movements</span>
        </FilterBar>
        <DataTable columns={columns} data={filtered} />
      </div>
    </div>
  );
}
