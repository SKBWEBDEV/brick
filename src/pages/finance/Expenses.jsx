import { useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { Plus, ArrowUpCircle } from 'lucide-react';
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

const CATEGORIES = ['Coal', 'Transport', 'Labour', 'Salary', 'Electricity', 'Maintenance', 'Fuel', 'Office', 'Other'];
const PAYMENT_METHODS = ['Cash', 'Bank Transfer', 'bKash', 'Nagad'];

export default function Expenses() {
  const { expenses, addExpense } = useData();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ date: todayISO(), category: '', description: '', amount: '', paymentMethod: '', paidBy: '' });

  const filtered = useMemo(() => {
    return expenses.filter((e) => {
      const matchesSearch = e.description.toLowerCase().includes(search.toLowerCase());
      const matchesCat = !category || e.category === category;
      return matchesSearch && matchesCat;
    });
  }, [expenses, search, category]);

  const total = expenses.reduce((s, e) => s + e.amount, 0);

  const columns = [
    { key: 'date', header: 'Date', render: (r) => formatDate(r.date) },
    { key: 'category', header: 'Category' },
    { key: 'description', header: 'Description' },
    { key: 'amount', header: 'Amount', render: (r) => <span className="font-semibold text-red-500">{formatCurrency(r.amount)}</span> },
    { key: 'paymentMethod', header: 'Payment Method' },
    { key: 'paidBy', header: 'Paid By' },
  ];

  return (
    <div>
      <PageHeader
        title="Expenses"
        subtitle="Coal, transport, labour, salary and other operating expenses"
        breadcrumb={[{ label: 'Finance', href: '/finance' }, { label: 'Expenses' }]}
        actions={<button className="btn-primary" onClick={() => setModalOpen(true)}><Plus size={16} /> Add Expense</button>}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <StatCard title="Total Expense" value={formatCurrency(total)} icon={ArrowUpCircle} accent="red" />
        <StatCard title="Expense Records" value={expenses.length} icon={ArrowUpCircle} accent="navy" />
      </div>

      <div className="card p-4 sm:p-5">
        <FilterBar className="mb-4">
          <SearchBar value={search} onChange={setSearch} placeholder="Search expense description..." className="sm:w-72" />
          <SelectInput options={CATEGORIES} value={category} onChange={(e) => setCategory(e.target.value)} placeholder="All Categories" className="sm:w-52" />
          <span className="text-xs text-slate-400 sm:ml-auto">{filtered.length} records</span>
        </FilterBar>
        <DataTable columns={columns} data={filtered} />
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Add Expense"
        footer={
          <>
            <button className="btn-outline" onClick={() => setModalOpen(false)}>Cancel</button>
            <button className="btn-primary" onClick={() => {
              if (!form.category || !form.amount) { toast.error('Category and amount are required'); return; }
              addExpense({ id: nextId('EX'), ...form, amount: Number(form.amount) });
              toast.success('Expense added successfully');
              setForm({ date: todayISO(), category: '', description: '', amount: '', paymentMethod: '', paidBy: '' });
              setModalOpen(false);
            }}>Save Expense</button>
          </>
        }
      >
        <div className="space-y-4">
          <FormInput label="Date" type="date" value={form.date} onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))} />
          <SelectInput label="Category" required options={CATEGORIES} value={form.category} onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))} />
          <FormInput label="Description" value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} />
          <FormInput label="Amount (৳)" type="number" required value={form.amount} onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value }))} />
          <SelectInput label="Payment Method" options={PAYMENT_METHODS} value={form.paymentMethod} onChange={(e) => setForm((f) => ({ ...f, paymentMethod: e.target.value }))} />
          <FormInput label="Paid By" placeholder="Office Account / Petty Cash" value={form.paidBy} onChange={(e) => setForm((f) => ({ ...f, paidBy: e.target.value }))} />
        </div>
      </Modal>
    </div>
  );
}
