import { useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { ShieldCheck, Users as UsersIcon, Check, X } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import { ROLES } from '../../data/mockData';
import { useData } from '../../context/DataContext';

const PERMISSIONS = ['view', 'create', 'edit', 'delete', 'export', 'approve'];

export default function Roles() {
  const { users } = useData();
  const [selected, setSelected] = useState(ROLES[0]);
  const [permState, setPermState] = useState(
    Object.fromEntries(ROLES.map((r) => [r.id, { ...r.permissions }]))
  );

  const togglePermission = (roleId, perm) => {
    setPermState((prev) => ({
      ...prev,
      [roleId]: { ...prev[roleId], [perm]: !prev[roleId][perm] },
    }));
  };

  return (
    <div>
      <PageHeader
        title="Roles & Permissions"
        subtitle="Configure access levels for each role in the system"
        breadcrumb={[{ label: 'Users & Roles', href: '/users' }, { label: 'Roles' }]}
        actions={<Link to="/users" className="btn-outline"><UsersIcon size={15} /> Manage Users</Link>}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 mb-6">
        {ROLES.map((role) => {
          const userCount = users.filter((u) => u.role === role.name).length;
          return (
            <button
              key={role.id}
              onClick={() => setSelected(role)}
              className={`card p-5 text-left hover:shadow-soft transition-all ${selected.id === role.id ? 'ring-2 ring-brand-500' : ''}`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="rounded-lg bg-brand-50 dark:bg-brand-500/10 p-2 text-brand-600 dark:text-brand-400">
                  <ShieldCheck size={18} />
                </div>
                <span className="text-xs font-medium text-slate-400">{userCount} user{userCount !== 1 ? 's' : ''}</span>
              </div>
              <h3 className="text-sm font-bold text-slate-800 dark:text-white mb-1">{role.name}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">{role.description}</p>
              <div className="flex flex-wrap gap-1.5">
                {role.modules.slice(0, 3).map((m) => (
                  <span key={m} className="text-[11px] px-2 py-0.5 rounded-full bg-slate-100 dark:bg-navy-700 text-slate-600 dark:text-slate-300">{m}</span>
                ))}
                {role.modules.length > 3 && (
                  <span className="text-[11px] px-2 py-0.5 rounded-full bg-slate-100 dark:bg-navy-700 text-slate-600 dark:text-slate-300">+{role.modules.length - 3} more</span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      <div className="card p-5">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Permissions — {selected.name}</h3>
            <p className="text-xs text-slate-400 mt-0.5">Toggle module-level permissions for this role</p>
          </div>
          <button
            className="btn-primary"
            onClick={() => toast.success(`Permissions updated for ${selected.name}`)}
          >
            Save Permissions
          </button>
        </div>

        <div className="overflow-x-auto scrollbar-thin">
          <table className="min-w-full">
            <thead>
              <tr className="border-b border-slate-200 dark:border-navy-700">
                <th className="table-th">Module</th>
                {PERMISSIONS.map((p) => (
                  <th key={p} className="table-th text-center capitalize">{p}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {selected.modules.map((mod) => (
                <tr key={mod}>
                  <td className="table-td font-medium">{mod}</td>
                  {PERMISSIONS.map((p) => (
                    <td key={p} className="table-td text-center">
                      <button
                        onClick={() => togglePermission(selected.id, p)}
                        className={`inline-flex h-6 w-6 items-center justify-center rounded-md transition ${
                          permState[selected.id][p]
                            ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400'
                            : 'bg-slate-100 text-slate-300 dark:bg-navy-700 dark:text-slate-500'
                        }`}
                      >
                        {permState[selected.id][p] ? <Check size={14} /> : <X size={14} />}
                      </button>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
