import { useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { Plus, ArrowDownCircle, ArrowUpCircle, Wallet } from 'lucide-react';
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

const TYPES = ['Received', 'Paid'];
const PAYMENT_METHODS = ['Cash', 'Bank Transfer', 'bKash', 'Nagad', 'Cheque'];

export default function Payments() {
  const { payments, addPayment, customers, suppliers } = useData();
  const [search, setSearch] = useState('');
  const [type, setType] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ date: todayISO(), party: '', type: '', amount: '', paymentMethod: '', reference: '' });

  const filtered = useMemo(() => {
    return payments.filter((p) => {
      const matchesSearch = `${p.party} ${p.reference}`.toLowerCase().includes(search.toLowerCase());
      const matchesType = !type || p.type === type;
      return matchesSearch && matchesType;
    });
  }, [payments, search, type]);

  const received = payments.filter((p) => p.type === 'Received').reduce((s, p) => s + p.amount, 0);
  const paid = payments.filter((p) => p.type === 'Paid').reduce((s, p) => s + p.amount, 0);

  const columns = [
    { key: 'date', header: 'Date', render: (r) => formatDate(r.date) },
    { key: 'party', header: 'Party' },
    { key: 'type', header: 'Type', render: (r) => <span className={r.type === 'Received' ? 'text-emerald-600 dark:text-emerald-400 font-medium' : 'text-red-500 font-medium'}>{r.type}</span> },
    { key: 'amount', header: 'Amount', render: (r) => formatCurrency(r.amount) },
    { key: 'paymentMethod', header: 'Method' },
    { key: 'reference', header: 'Reference' },
  ];

  const allParties = [...customers.map((c) => c.name), ...suppliers.map((s) => s.name)];

  return (
    <div>
      <PageHeader
        title="Payments"
        subtitle="Money received from customers and paid to suppliers"
        breadcrumb={[{ label: 'Finance', href: '/finance' }, { label: 'Payments' }]}
        actions={<button className="btn-primary" onClick={() => setModalOpen(true)}><Plus size={16} /> Add Payment</button>}
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <StatCard title="Total Received" value={formatCurrency(received)} icon={ArrowDownCircle} accent="green" />
        <StatCard title="Total Paid" value={formatCurrency(paid)} icon={ArrowUpCircle} accent="red" />
        <StatCard title="Net Cash Flow" value={formatCurrency(received - paid)} icon={Wallet} accent="brand" />
      </div>

      <div className="card p-4 sm:p-5">
        <FilterBar className="mb-4">
          <SearchBar value={search} onChange={setSearch} placeholder="Search party or reference..." className="sm:w-72" />
          <SelectInput options={TYPES} value={type} onChange={(e) => setType(e.target.value)} placeholder="All Types" className="sm:w-44" />
          <span className="text-xs text-slate-400 sm:ml-auto">{filtered.length} records</span>
        </FilterBar>
        <DataTable columns={columns} data={filtered} />
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Add Payment"
        footer={
          <>
            <button className="btn-outline" onClick={() => setModalOpen(false)}>Cancel</button>
            <button className="btn-primary" onClick={() => {
              if (!form.party || !form.type || !form.amount) { toast.error('Party, type and amount are required'); return; }
              addPayment({ id: nextId('PM'), ...form, amount: Number(form.amount) });
              toast.success('Payment recorded successfully');
              setForm({ date: todayISO(), party: '', type: '', amount: '', paymentMethod: '', reference: '' });
              setModalOpen(false);
            }}>Save Payment</button>
          </>
        }
      >
        <div className="space-y-4">
          <FormInput label="Date" type="date" value={form.date} onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))} />
          <SelectInput label="Party" required options={allParties} value={form.party} onChange={(e) => setForm((f) => ({ ...f, party: e.target.value }))} />
          <SelectInput label="Type" required options={TYPES} value={form.type} onChange={(e) => setForm((f) => ({ ...f, type: e.target.value }))} />
          <FormInput label="Amount (৳)" type="number" required value={form.amount} onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value }))} />
          <SelectInput label="Payment Method" options={PAYMENT_METHODS} value={form.paymentMethod} onChange={(e) => setForm((f) => ({ ...f, paymentMethod: e.target.value }))} />
          <FormInput label="Reference" placeholder="Invoice / PINV number" value={form.reference} onChange={(e) => setForm((f) => ({ ...f, reference: e.target.value }))} />
        </div>
      </Modal>
    </div>
  );
}
