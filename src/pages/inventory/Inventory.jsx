import { useMemo, useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Boxes, Flame, Layers, AlertTriangle, SlidersHorizontal } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import StatCard from '../../components/common/StatCard';
import FilterBar from '../../components/common/FilterBar';
import SearchBar from '../../components/common/SearchBar';
import SelectInput from '../../components/common/SelectInput';
import DataTable from '../../components/common/DataTable';
import StatusBadge from '../../components/common/StatusBadge';
import Modal from '../../components/common/Modal';
import FormInput from '../../components/common/FormInput';
import { formatNumber } from '../../utils/format';
import { useData } from '../../context/DataContext';

const CATEGORIES = ['Finished Bricks', 'Coal', 'Raw Materials', 'Spare Parts'];

export default function Inventory() {
  const { inventory, adjustStock } = useData();
  const [params, setParams] = useSearchParams();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [adjustItem, setAdjustItem] = useState(null);
  const [newQty, setNewQty] = useState('');
  const [note, setNote] = useState('');

  useEffect(() => {
    if (params.get('adjust') === '1' && inventory.length) {
      setAdjustItem(inventory[0]);
      params.delete('adjust');
      setParams(params, { replace: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filtered = useMemo(() => {
    return inventory.filter((i) => {
      const matchesSearch = i.item.toLowerCase().includes(search.toLowerCase());
      const matchesCat = !category || i.category === category;
      return matchesSearch && matchesCat;
    });
  }, [inventory, search, category]);

  const brickStock = inventory.filter((i) => i.category === 'Finished Bricks').reduce((s, i) => s + i.current, 0);
  const coalStock = inventory.filter((i) => i.category === 'Coal').reduce((s, i) => s + i.current, 0);
  const rawStock = inventory.filter((i) => i.category === 'Raw Materials').reduce((s, i) => s + i.current, 0);
  const lowStockCount = inventory.filter((i) => i.status === 'Low Stock').length;

  const columns = [
    { key: 'item', header: 'Item' },
    { key: 'category', header: 'Category' },
    { key: 'opening', header: 'Opening', render: (r) => formatNumber(r.opening) },
    { key: 'purchased', header: 'Purchased', render: (r) => formatNumber(r.purchased) },
    { key: 'produced', header: 'Produced', render: (r) => formatNumber(r.produced) },
    { key: 'used', header: 'Used', render: (r) => formatNumber(r.used) },
    { key: 'sold', header: 'Sold', render: (r) => formatNumber(r.sold) },
    { key: 'damaged', header: 'Damaged', render: (r) => formatNumber(r.damaged) },
    { key: 'current', header: 'Current Stock', render: (r) => <span className="font-semibold">{formatNumber(r.current)} {r.unit}</span> },
    { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
    {
      key: 'actions', header: 'Actions', render: (r) => (
        <button
          onClick={() => { setAdjustItem(r); setNewQty(r.current); setNote(''); }}
          className="text-xs font-medium text-brand-600 dark:text-brand-400 hover:underline"
        >
          Adjust
        </button>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="Stock Overview"
        subtitle="Track finished bricks, coal, raw materials and spare parts"
        breadcrumb={[{ label: 'Inventory' }]}
        actions={
          <>
            <Link to="/inventory/movements" className="btn-outline">View Movements</Link>
            <button className="btn-primary" onClick={() => { setAdjustItem(inventory[0]); setNewQty(inventory[0]?.current); }}>
              <SlidersHorizontal size={15} /> Stock Adjustment
            </button>
          </>
        }
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <StatCard title="Total Brick Stock" value={`${formatNumber(brickStock)} Pcs`} icon={Boxes} accent="brand" />
        <StatCard title="Coal Stock" value={`${coalStock.toFixed(1)} Ton`} icon={Flame} accent="amber" />
        <StatCard title="Raw Material Stock" value={`${formatNumber(rawStock)} Ton`} icon={Layers} accent="navy" />
        <StatCard title="Low Stock Items" value={lowStockCount} icon={AlertTriangle} accent="red" />
      </div>

      <div className="card p-4 sm:p-5">
        <FilterBar className="mb-4">
          <SearchBar value={search} onChange={setSearch} placeholder="Search inventory items..." className="sm:w-72" />
          <SelectInput options={CATEGORIES} value={category} onChange={(e) => setCategory(e.target.value)} placeholder="All Categories" className="sm:w-52" />
          <span className="text-xs text-slate-400 sm:ml-auto">{filtered.length} items</span>
        </FilterBar>
        <DataTable columns={columns} data={filtered} />
      </div>

      <Modal
        open={!!adjustItem}
        onClose={() => setAdjustItem(null)}
        title="Stock Adjustment"
        footer={
          <>
            <button className="btn-outline" onClick={() => setAdjustItem(null)}>Cancel</button>
            <button
              className="btn-primary"
              onClick={() => {
                if (newQty === '' || isNaN(Number(newQty))) {
                  toast.error('Please enter a valid quantity');
                  return;
                }
                adjustStock(adjustItem.id, Number(newQty), `${adjustItem.item} → ${newQty} ${adjustItem.unit}`);
                toast.success(`${adjustItem.item} stock adjusted to ${formatNumber(newQty)} ${adjustItem.unit}`);
                setAdjustItem(null);
              }}
            >
              Save Adjustment
            </button>
          </>
        }
      >
        {adjustItem && (
          <div className="space-y-4">
            <SelectInput
              label="Item"
              options={inventory.map((i) => i.item)}
              value={adjustItem.item}
              onChange={(e) => {
                const item = inventory.find((i) => i.item === e.target.value);
                setAdjustItem(item);
                setNewQty(item.current);
              }}
            />
            <div className="grid grid-cols-2 gap-4">
              <FormInput label="Current Stock" value={`${formatNumber(adjustItem.current)} ${adjustItem.unit}`} disabled />
              <FormInput label="New Quantity" type="number" value={newQty} onChange={(e) => setNewQty(e.target.value)} />
            </div>
            <FormInput label="Reason / Note" placeholder="e.g. Physical stock count correction" value={note} onChange={(e) => setNote(e.target.value)} />
          </div>
        )}
      </Modal>
    </div>
  );
}
