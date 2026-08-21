import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Plus, Eye, Building2 } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import StatCard from '../../components/common/StatCard';
import FilterBar from '../../components/common/FilterBar';
import SearchBar from '../../components/common/SearchBar';
import SelectInput from '../../components/common/SelectInput';
import DataTable from '../../components/common/DataTable';
import StatusBadge from '../../components/common/StatusBadge';
import Modal from '../../components/common/Modal';
import FormInput from '../../components/common/FormInput';
import { formatCurrency } from '../../utils/format';
import { useData, nextId } from '../../context/DataContext';

const CATEGORIES = ['Coal', 'Raw Materials', 'Spare Parts', 'Fuel', 'Other'];

export default function Suppliers() {
  const { suppliers, addSupplier } = useData();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', category: '', address: '' });
  const navigate = useNavigate();

  const filtered = useMemo(() => {
    return suppliers.filter((s) => {
      const matchesSearch = `${s.name} ${s.phone}`.toLowerCase().includes(search.toLowerCase());
      const matchesCat = !category || s.category === category;
      return matchesSearch && matchesCat;
    });
  }, [suppliers, search, category]);

  const totalPayable = suppliers.reduce((s, sup) => s + sup.totalDue, 0);
  const totalPurchase = suppliers.reduce((s, sup) => s + sup.totalPurchase, 0);

  const columns = [
    { key: 'name', header: 'Supplier', render: (r) => <span className="font-semibold text-slate-800 dark:text-white">{r.name}</span> },
    { key: 'phone', header: 'Phone' },
    { key: 'category', header: 'Category' },
    { key: 'totalPurchase', header: 'Total Purchase', render: (r) => formatCurrency(r.totalPurchase) },
    { key: 'totalPaid', header: 'Paid', render: (r) => formatCurrency(r.totalPaid) },
    { key: 'totalDue', header: 'Due', render: (r) => <span className={r.totalDue > 0 ? 'text-red-500 font-medium' : ''}>{formatCurrency(r.totalDue)}</span> },
    { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
    {
      key: 'actions', header: 'Actions', render: (r) => (
        <button onClick={() => navigate(`/suppliers/${r.id}`)} className="p-1.5 rounded-md text-slate-400 hover:text-brand-600 hover:bg-brand-50 dark:hover:bg-brand-500/10 transition"><Eye size={15} /></button>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="Supplier Management"
        subtitle="Manage coal, raw material and spare parts suppliers"
        breadcrumb={[{ label: 'Suppliers' }]}
        actions={<button className="btn-primary" onClick={() => setModalOpen(true)}><Plus size={16} /> Add Supplier</button>}
      />

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
        <StatCard title="Total Suppliers" value={suppliers.length} icon={Building2} accent="brand" />
        <StatCard title="Total Purchase Value" value={formatCurrency(totalPurchase)} icon={Building2} accent="navy" />
        <StatCard title="Total Payable" value={formatCurrency(totalPayable)} icon={Building2} accent="red" />
      </div>

      <div className="card p-4 sm:p-5">
        <FilterBar className="mb-4">
          <SearchBar value={search} onChange={setSearch} placeholder="Search suppliers..." className="sm:w-72" />
          <SelectInput options={CATEGORIES} value={category} onChange={(e) => setCategory(e.target.value)} placeholder="All Categories" className="sm:w-48" />
          <span className="text-xs text-slate-400 sm:ml-auto">{filtered.length} suppliers</span>
        </FilterBar>
        <DataTable columns={columns} data={filtered} />
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Add New Supplier"
        footer={
          <>
            <button className="btn-outline" onClick={() => setModalOpen(false)}>Cancel</button>
            <button
              className="btn-primary"
              onClick={() => {
                if (!form.name || !form.phone || !form.category) {
                  toast.error('Name, phone and category are required');
                  return;
                }
                addSupplier({ id: nextId('S'), ...form, totalPurchase: 0, totalPaid: 0, totalDue: 0, status: 'Active' });
                toast.success(`Supplier ${form.name} added`);
                setForm({ name: '', phone: '', category: '', address: '' });
                setModalOpen(false);
              }}
            >
              Save Supplier
            </button>
          </>
        }
      >
        <div className="space-y-4">
          <FormInput label="Supplier Name" required value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
          <FormInput label="Phone" required value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} />
          <SelectInput label="Category" required options={CATEGORIES} value={form.category} onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))} />
          <FormInput label="Address" value={form.address} onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))} />
        </div>
      </Modal>
    </div>
  );
}
