import { useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { Plus, ArrowDownCircle } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import StatCard from '../../components/common/StatCard';
import FilterBar from '../../components/common/FilterBar';
import SearchBar from '../../components/common/SearchBar';
import SelectInput from '../../components/common/SelectInput';
import DataTable from '../../components/common/DataTable';
import Modal from '../../components/common/Modal';
import FormInput from '../../components/common/FormInput';
import { formatCurrency, formatDate, todayISO } from '../../utils/format';
import { useData, nextId } from '../../context/DataContext';

const SOURCES = ['Brick Sales', 'Customer Payment', 'Other Income'];

export default function Income() {
  const { income, addIncomeRecord } = useData();
  const [search, setSearch] = useState('');
  const [source, setSource] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ date: todayISO(), source: '', description: '', amount: '' });

  const filtered = useMemo(() => {
    return income.filter((i) => {
      const matchesSearch = i.description.toLowerCase().includes(search.toLowerCase());
      const matchesSource = !source || i.source === source;
      return matchesSearch && matchesSource;
    });
  }, [income, search, source]);

  const total = income.reduce((s, i) => s + i.amount, 0);

  const columns = [
    { key: 'date', header: 'Date', render: (r) => formatDate(r.date) },
    { key: 'source', header: 'Source' },
    { key: 'description', header: 'Description' },
    { key: 'amount', header: 'Amount', render: (r) => <span className="font-semibold text-emerald-600 dark:text-emerald-400">{formatCurrency(r.amount)}</span> },
  ];

  return (
    <div>
      <PageHeader
        title="Income"
        subtitle="Brick sales, customer payments and other income"
        breadcrumb={[{ label: 'Finance', href: '/finance' }, { label: 'Income' }]}
        actions={<button className="btn-primary" onClick={() => setModalOpen(true)}><Plus size={16} /> Add Income</button>}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <StatCard title="Total Income" value={formatCurrency(total)} icon={ArrowDownCircle} accent="green" />
        <StatCard title="Income Records" value={income.length} icon={ArrowDownCircle} accent="navy" />
      </div>

      <div className="card p-4 sm:p-5">
        <FilterBar className="mb-4">
          <SearchBar value={search} onChange={setSearch} placeholder="Search income description..." className="sm:w-72" />
          <SelectInput options={SOURCES} value={source} onChange={(e) => setSource(e.target.value)} placeholder="All Sources" className="sm:w-52" />
          <span className="text-xs text-slate-400 sm:ml-auto">{filtered.length} records</span>
        </FilterBar>
        <DataTable columns={columns} data={filtered} />
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Add Income"
        footer={
          <>
            <button className="btn-outline" onClick={() => setModalOpen(false)}>Cancel</button>
            <button className="btn-primary" onClick={() => {
              if (!form.source || !form.amount) { toast.error('Source and amount are required'); return; }
              addIncomeRecord({ id: nextId('IN'), ...form, amount: Number(form.amount) });
              toast.success('Income record added');
              setForm({ date: todayISO(), source: '', description: '', amount: '' });
              setModalOpen(false);
            }}>Save Income</button>
          </>
        }
      >
        <div className="space-y-4">
          <FormInput label="Date" type="date" value={form.date} onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))} />
          <SelectInput label="Source" required options={SOURCES} value={form.source} onChange={(e) => setForm((f) => ({ ...f, source: e.target.value }))} />
          <FormInput label="Description" value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} />
          <FormInput label="Amount (৳)" type="number" required value={form.amount} onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value }))} />
        </div>
      </Modal>
    </div>
  );
}
