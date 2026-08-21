import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Plus, Pencil, Trash2, ShieldCheck } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import StatCard from '../../components/common/StatCard';
import FilterBar from '../../components/common/FilterBar';
import SearchBar from '../../components/common/SearchBar';
import SelectInput from '../../components/common/SelectInput';
import DataTable from '../../components/common/DataTable';
import StatusBadge from '../../components/common/StatusBadge';
import Modal from '../../components/common/Modal';
import FormInput from '../../components/common/FormInput';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import { ROLES } from '../../data/mockData';
import { useData, nextId } from '../../context/DataContext';

export default function Users() {
  const { users, addUser, updateUser, deleteUser } = useData();
  const [search, setSearch] = useState('');
  const [role, setRole] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editUser, setEditUser] = useState(null);
  const [deleteRow, setDeleteRow] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', role: '', status: 'Active' });

  const filtered = useMemo(() => {
    return users.filter((u) => {
      const matchesSearch = `${u.name} ${u.email}`.toLowerCase().includes(search.toLowerCase());
      const matchesRole = !role || u.role === role;
      return matchesSearch && matchesRole;
    });
  }, [users, search, role]);

  const columns = [
    { key: 'name', header: 'Name', render: (r) => <span className="font-semibold text-slate-800 dark:text-white">{r.name}</span> },
    { key: 'email', header: 'Email' },
    { key: 'role', header: 'Role' },
    { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
    { key: 'lastLogin', header: 'Last Login' },
    {
      key: 'actions', header: 'Actions', render: (r) => (
        <div className="flex items-center gap-1.5">
          <button onClick={() => { setEditUser(r); setForm(r); setModalOpen(true); }} className="p-1.5 rounded-md text-slate-400 hover:text-amber-600 hover:bg-amber-50 dark:hover:bg-amber-500/10 transition"><Pencil size={15} /></button>
          <button onClick={() => setDeleteRow(r)} className="p-1.5 rounded-md text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10 transition"><Trash2 size={15} /></button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="Users"
        subtitle="Manage system users and their assigned roles"
        breadcrumb={[{ label: 'Users & Roles' }]}
        actions={
          <>
            <Link to="/roles" className="btn-outline"><ShieldCheck size={15} /> Manage Roles</Link>
            <button className="btn-primary" onClick={() => { setEditUser(null); setForm({ name: '', email: '', role: '', status: 'Active' }); setModalOpen(true); }}>
              <Plus size={16} /> Add User
            </button>
          </>
        }
      />

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
        <StatCard title="Total Users" value={users.length} accent="brand" />
        <StatCard title="Active Users" value={users.filter((u) => u.status === 'Active').length} accent="green" />
        <StatCard title="Roles Defined" value={ROLES.length} accent="navy" />
      </div>

      <div className="card p-4 sm:p-5">
        <FilterBar className="mb-4">
          <SearchBar value={search} onChange={setSearch} placeholder="Search users..." className="sm:w-72" />
          <SelectInput options={ROLES.map((r) => r.name)} value={role} onChange={(e) => setRole(e.target.value)} placeholder="All Roles" className="sm:w-52" />
          <span className="text-xs text-slate-400 sm:ml-auto">{filtered.length} users</span>
        </FilterBar>
        <DataTable columns={columns} data={filtered} />
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editUser ? 'Edit User' : 'Add User'}
        footer={
          <>
            <button className="btn-outline" onClick={() => setModalOpen(false)}>Cancel</button>
            <button className="btn-primary" onClick={() => {
              if (!form.name || !form.email || !form.role) { toast.error('Name, email and role are required'); return; }
              if (editUser) {
                updateUser(editUser.id, form);
                toast.success(`User ${form.name} updated`);
              } else {
                addUser({ id: nextId('U'), ...form, lastLogin: '—' });
                toast.success(`User ${form.name} added`);
              }
              setModalOpen(false);
            }}>{editUser ? 'Save Changes' : 'Add User'}</button>
          </>
        }
      >
        <div className="space-y-4">
          <FormInput label="Full Name" required value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
          <FormInput label="Email" type="email" required value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} />
          <SelectInput label="Role" required options={ROLES.map((r) => r.name)} value={form.role} onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))} />
          <SelectInput label="Status" options={['Active', 'Inactive']} value={form.status} onChange={(e) => setForm((f) => ({ ...f, status: e.target.value }))} />
        </div>
      </Modal>

      <ConfirmDialog
        open={!!deleteRow}
        onClose={() => setDeleteRow(null)}
        onConfirm={() => { deleteUser(deleteRow.id); toast.success(`User ${deleteRow.name} removed`); }}
        message={`Are you sure you want to remove ${deleteRow?.name} from the system?`}
      />
    </div>
  );
}
