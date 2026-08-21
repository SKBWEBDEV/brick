import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import PageHeader from '../../components/common/PageHeader';
import FormInput from '../../components/common/FormInput';
import SelectInput from '../../components/common/SelectInput';
import { KILNS, BRICK_TYPES } from '../../data/mockData';
import { formatCurrency, todayISO } from '../../utils/format';
import { useData, nextId } from '../../context/DataContext';
import { Save, RotateCcw } from 'lucide-react';

const initialForm = {
  date: todayISO(),
  kiln: '',
  brickType: '',
  batch: '',
  coalUsed: '',
  labourCost: '',
  otherCost: '',
  totalProduced: '',
  damagedBrick: '',
  remarks: '',
};

export default function AddProduction() {
  const { addProduction, production } = useData();
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const calc = useMemo(() => {
    const total = Number(form.totalProduced) || 0;
    const damaged = Number(form.damagedBrick) || 0;
    const good = Math.max(total - damaged, 0);
    const damagePct = total > 0 ? (damaged / total) * 100 : 0;
    const coalCost = (Number(form.coalUsed) || 0) * 18500; // approx rate per ton
    const totalCost = coalCost + (Number(form.labourCost) || 0) + (Number(form.otherCost) || 0);
    const costPerBrick = total > 0 ? totalCost / total : 0;
    return { good, damagePct, totalCost, costPerBrick };
  }, [form]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.kiln || !form.brickType || !form.batch || !form.totalProduced) {
      toast.error('Please fill in all required fields');
      return;
    }
    const record = {
      id: nextId('P'),
      date: form.date,
      batch: form.batch,
      kiln: form.kiln,
      brickType: form.brickType,
      produced: Number(form.totalProduced),
      good: calc.good,
      damaged: Number(form.damagedBrick) || 0,
      coalUsed: Number(form.coalUsed) || 0,
      cost: Math.round(calc.totalCost),
      status: 'Completed',
      remarks: form.remarks,
    };
    addProduction(record);
    toast.success(`Production batch ${form.batch} added successfully`);
    navigate('/production/history');
  };

  return (
    <div>
      <PageHeader title="Add Production" subtitle="Record a new production batch with automatic cost calculation" breadcrumb={[{ label: 'Production', href: '/production' }, { label: 'Add Production' }]} />

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 card p-5 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormInput label="Production Date" type="date" required value={form.date} onChange={update('date')} />
            <SelectInput label="Kiln" required options={KILNS.map((k) => k.name)} value={form.kiln} onChange={update('kiln')} />
            <SelectInput label="Brick Type" required options={BRICK_TYPES} value={form.brickType} onChange={update('brickType')} />
            <FormInput label="Batch Number" required placeholder="B-2026-120" value={form.batch} onChange={update('batch')} />
          </div>

          <div className="border-t border-slate-100 dark:border-navy-700 pt-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400 mb-3">Materials & Cost</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <FormInput label="Coal Used (Ton)" type="number" step="0.1" placeholder="24.5" value={form.coalUsed} onChange={update('coalUsed')} />
              <FormInput label="Labour Cost (৳)" type="number" placeholder="85000" value={form.labourCost} onChange={update('labourCost')} />
              <FormInput label="Other Cost (৳)" type="number" placeholder="12000" value={form.otherCost} onChange={update('otherCost')} />
            </div>
          </div>

          <div className="border-t border-slate-100 dark:border-navy-700 pt-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400 mb-3">Output</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormInput label="Total Produced" type="number" required placeholder="38500" value={form.totalProduced} onChange={update('totalProduced')} />
              <FormInput label="Damaged Brick" type="number" placeholder="1650" value={form.damagedBrick} onChange={update('damagedBrick')} />
            </div>
          </div>

          <div className="border-t border-slate-100 dark:border-navy-700 pt-5">
            <FormInput label="Remarks" placeholder="Optional notes about this batch" value={form.remarks} onChange={update('remarks')} />
          </div>

          <div className="flex items-center gap-2 pt-2">
            <button type="submit" className="btn-primary"><Save size={16} /> Save Production</button>
            <button type="button" className="btn-outline" onClick={() => setForm(initialForm)}><RotateCcw size={16} /> Reset</button>
          </div>
        </div>

        <div className="space-y-5">
          <div className="card p-5">
            <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-4">Auto-Calculated Summary</h3>
            <div className="space-y-3">
              <SummaryRow label="Good Bricks" value={calc.good.toLocaleString()} />
              <SummaryRow label="Damaged Bricks" value={(Number(form.damagedBrick) || 0).toLocaleString()} />
              <SummaryRow label="Damage %" value={`${calc.damagePct.toFixed(2)}%`} highlight={calc.damagePct > 5 ? 'red' : 'green'} />
              <SummaryRow label="Total Production Cost" value={formatCurrency(calc.totalCost)} />
              <SummaryRow label="Cost Per Brick" value={`৳ ${calc.costPerBrick.toFixed(2)}`} />
            </div>
          </div>
          <div className="card p-5 bg-brand-50/50 dark:bg-navy-700/30 border-brand-100 dark:border-navy-600">
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Cost per brick is estimated using coal cost (৳18,500/ton), labour cost, and other overheads
              divided by total bricks produced. Figures update live as you type.
            </p>
          </div>
        </div>
      </form>
    </div>
  );
}

function SummaryRow({ label, value, highlight }) {
  const colorMap = {
    red: 'text-red-600 dark:text-red-400',
    green: 'text-emerald-600 dark:text-emerald-400',
  };
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-slate-500 dark:text-slate-400">{label}</span>
      <span className={`text-sm font-semibold ${highlight ? colorMap[highlight] : 'text-slate-800 dark:text-white'}`}>{value}</span>
    </div>
  );
}
