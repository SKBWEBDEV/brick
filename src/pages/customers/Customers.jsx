import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Plus, Eye, Users as UsersIcon } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import StatCard from '../../components/common/StatCard';
import FilterBar from '../../components/common/FilterBar';
import SearchBar from '../../components/common/SearchBar';
import DataTable from '../../components/common/DataTable';
import StatusBadge from '../../components/common/StatusBadge';
import Modal from '../../components/common/Modal';
import FormInput from '../../components/common/FormInput';
import { formatCurrency } from '../../utils/format';
import { useData, nextId } from '../../context/DataContext';

export default function Customers() {
  const { customers, addCustomer } = useData();
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', business: '', address: '' });
  const navigate = useNavigate();

  const filtered = useMemo(() => customers.filter((c) => `${c.name} ${c.phone} ${c.business}`.toLowerCase().includes(search.toLowerCase())), [customers, search]);

  const totalDue = customers.reduce((s, c) => s + c.totalDue, 0);
  const totalPurchase = customers.reduce((s, c) => s + c.totalPurchase, 0);

  const columns = [
    { key: 'name', header: 'Customer', render: (r) => <span className="font-semibold text-slate-800 dark:text-white">{r.name}</span> },
    { key: 'phone', header: 'Phone' },
    { key: 'business', header: 'Business' },
    { key: 'totalPurchase', header: 'Total Purchase', render: (r) => formatCurrency(r.totalPurchase) },
    { key: 'totalPaid', header: 'Total Paid', render: (r) => formatCurrency(r.totalPaid) },
    { key: 'totalDue', header: 'Total Due', render: (r) => <span className={r.totalDue > 0 ? 'text-red-500 font-medium' : ''}>{formatCurrency(r.totalDue)}</span> },
    { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
    {
      key: 'actions', header: 'Actions', render: (r) => (
        <button onClick={() => navigate(`/customers/${r.id}`)} className="p-1.5 rounded-md text-slate-400 hover:text-brand-600 hover:bg-brand-50 dark:hover:bg-brand-500/10 transition"><Eye size={15} /></button>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="Customer Management"
        subtitle="Manage customer accounts, purchases and dues"
        breadcrumb={[{ label: 'Customers' }]}
        actions={<button className="btn-primary" onClick={() => setModalOpen(true)}><Plus size={16} /> Add Customer</button>}
      />

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
        <StatCard title="Total Customers" value={customers.length} icon={UsersIcon} accent="brand" />
        <StatCard title="Total Purchase Value" value={formatCurrency(totalPurchase)} icon={UsersIcon} accent="navy" />
        <StatCard title="Total Receivable" value={formatCurrency(totalDue)} icon={UsersIcon} accent="red" />
      </div>

      <div className="card p-4 sm:p-5">
        <FilterBar className="mb-4">
          <SearchBar value={search} onChange={setSearch} placeholder="Search customers..." className="sm:w-72" />
          <span className="text-xs text-slate-400 sm:ml-auto">{filtered.length} customers</span>
        </FilterBar>
        <DataTable columns={columns} data={filtered} />
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Add New Customer"
        footer={
          <>
            <button className="btn-outline" onClick={() => setModalOpen(false)}>Cancel</button>
            <button
              className="btn-primary"
              onClick={() => {
                if (!form.name || !form.phone) {
                  toast.error('Name and phone are required');
                  return;
                }
                addCustomer({ id: nextId('C'), ...form, totalPurchase: 0, totalPaid: 0, totalDue: 0, status: 'Active' });
                toast.success(`Customer ${form.name} added`);
                setForm({ name: '', phone: '', business: '', address: '' });
                setModalOpen(false);
              }}
            >
              Save Customer
            </button>
          </>
        }
      >
        <div className="space-y-4">
          <FormInput label="Customer Name" required value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
          <FormInput label="Phone" required value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} />
          <FormInput label="Business" value={form.business} onChange={(e) => setForm((f) => ({ ...f, business: e.target.value }))} />
          <FormInput label="Address" value={form.address} onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))} />
        </div>
      </Modal>
    </div>
  );
}
