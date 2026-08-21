import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Plus, Eye, Pencil, Trash2, Download } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import FilterBar from '../../components/common/FilterBar';
import SearchBar from '../../components/common/SearchBar';
import SelectInput from '../../components/common/SelectInput';
import DataTable from '../../components/common/DataTable';
import StatusBadge from '../../components/common/StatusBadge';
import Modal from '../../components/common/Modal';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import { KILNS } from '../../data/mockData';
import { formatCurrency, formatNumber, formatDate } from '../../utils/format';
import { useData } from '../../context/DataContext';

export default function ProductionHistory() {
  const { production, deleteProduction } = useData();
  const [search, setSearch] = useState('');
  const [kilnFilter, setKilnFilter] = useState('');
  const [viewRow, setViewRow] = useState(null);
  const [deleteRow, setDeleteRow] = useState(null);

  const filtered = useMemo(() => {
    return production.filter((p) => {
      const matchesSearch = `${p.batch} ${p.kiln} ${p.brickType}`.toLowerCase().includes(search.toLowerCase());
      const matchesKiln = !kilnFilter || p.kiln === kilnFilter;
      return matchesSearch && matchesKiln;
    });
  }, [production, search, kilnFilter]);

  const columns = [
    { key: 'date', header: 'Date', render: (r) => formatDate(r.date) },
    { key: 'batch', header: 'Batch' },
    { key: 'kiln', header: 'Kiln' },
    { key: 'brickType', header: 'Brick Type' },
    { key: 'produced', header: 'Production', render: (r) => formatNumber(r.produced) },
    { key: 'good', header: 'Good', render: (r) => formatNumber(r.good) },
    { key: 'damaged', header: 'Damaged', render: (r) => formatNumber(r.damaged) },
    { key: 'coalUsed', header: 'Coal Used', render: (r) => `${r.coalUsed} T` },
    { key: 'cost', header: 'Cost', render: (r) => formatCurrency(r.cost) },
    { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
    {
      key: 'actions', header: 'Actions', render: (r) => (
        <div className="flex items-center gap-1.5">
          <button onClick={() => setViewRow(r)} className="p-1.5 rounded-md text-slate-400 hover:text-brand-600 hover:bg-brand-50 dark:hover:bg-brand-500/10 transition"><Eye size={15} /></button>
          <button onClick={() => toast.success(`Edit form opened for ${r.batch} (demo)`)} className="p-1.5 rounded-md text-slate-400 hover:text-amber-600 hover:bg-amber-50 dark:hover:bg-amber-500/10 transition"><Pencil size={15} /></button>
          <button onClick={() => setDeleteRow(r)} className="p-1.5 rounded-md text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10 transition"><Trash2 size={15} /></button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="Production History"
        subtitle="Complete record of all production batches"
        breadcrumb={[{ label: 'Production', href: '/production' }, { label: 'Production History' }]}
        actions={
          <>
            <button className="btn-outline" onClick={() => toast.success('Exporting production history (demo)')}><Download size={15} /> Export</button>
            <Link to="/production/add" className="btn-primary"><Plus size={16} /> Add Production</Link>
          </>
        }
      />

      <div className="card p-4 sm:p-5">
        <FilterBar className="mb-4">
          <SearchBar value={search} onChange={setSearch} placeholder="Search by batch, kiln, brick type..." className="sm:w-72" />
          <SelectInput options={KILNS.map((k) => k.name)} value={kilnFilter} onChange={(e) => setKilnFilter(e.target.value)} placeholder="All Kilns" className="sm:w-48" />
          <span className="text-xs text-slate-400 sm:ml-auto">{filtered.length} records found</span>
        </FilterBar>
        <DataTable columns={columns} data={filtered} />
      </div>

      <Modal open={!!viewRow} onClose={() => setViewRow(null)} title={`Batch ${viewRow?.batch}`} size="md">
        {viewRow && (
          <div className="grid grid-cols-2 gap-4 text-sm">
            <DetailField label="Date" value={formatDate(viewRow.date)} />
            <DetailField label="Kiln" value={viewRow.kiln} />
            <DetailField label="Brick Type" value={viewRow.brickType} />
            <DetailField label="Status" value={<StatusBadge status={viewRow.status} />} />
            <DetailField label="Total Produced" value={formatNumber(viewRow.produced)} />
            <DetailField label="Good Bricks" value={formatNumber(viewRow.good)} />
            <DetailField label="Damaged Bricks" value={formatNumber(viewRow.damaged)} />
            <DetailField label="Damage %" value={`${((viewRow.damaged / viewRow.produced) * 100).toFixed(2)}%`} />
            <DetailField label="Coal Used" value={`${viewRow.coalUsed} Ton`} />
            <DetailField label="Production Cost" value={formatCurrency(viewRow.cost)} />
            <DetailField label="Cost Per Brick" value={`৳ ${(viewRow.cost / viewRow.produced).toFixed(2)}`} />
            {viewRow.remarks && <DetailField label="Remarks" value={viewRow.remarks} full />}
          </div>
        )}
      </Modal>

      <ConfirmDialog
        open={!!deleteRow}
        onClose={() => setDeleteRow(null)}
        onConfirm={() => {
          deleteProduction(deleteRow.id);
          toast.success(`Batch ${deleteRow.batch} deleted`);
        }}
        message={`Are you sure you want to delete batch ${deleteRow?.batch}? This action cannot be undone.`}
      />
    </div>
  );
}

function DetailField({ label, value, full }) {
  return (
    <div className={full ? 'col-span-2' : ''}>
      <p className="text-xs text-slate-400 mb-0.5">{label}</p>
      <p className="font-medium text-slate-800 dark:text-white">{value}</p>
    </div>
  );
}
