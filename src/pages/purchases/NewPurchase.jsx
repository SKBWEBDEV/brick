import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Save, RotateCcw } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import FormInput from '../../components/common/FormInput';
import SelectInput from '../../components/common/SelectInput';
import { formatCurrency, todayISO } from '../../utils/format';
import { useData, nextId } from '../../context/DataContext';

const CATEGORIES = ['Coal', 'Raw Materials', 'Spare Parts', 'Fuel', 'Other'];
const PAYMENT_METHODS = ['Cash', 'Bank Transfer', 'bKash', 'Nagad', 'Cheque'];

const initialForm = {
  supplier: '', date: todayISO(), category: '', product: '', quantity: '', unitPrice: '',
  transport: '', paid: '', paymentMethod: '', invoiceNumber: '',
};

export default function NewPurchase() {
  const { addPurchase, suppliers } = useData();
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const calc = useMemo(() => {
    const qty = Number(form.quantity) || 0;
    const price = Number(form.unitPrice) || 0;
    const transport = Number(form.transport) || 0;
    const paid = Number(form.paid) || 0;
    const total = qty * price + transport;
    const due = Math.max(total - paid, 0);
    return { total, due };
  }, [form]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.supplier || !form.category || !form.product || !form.quantity) {
      toast.error('Please fill in all required fields');
      return;
    }
    const invoice = form.invoiceNumber || `PINV-${3020 + Math.floor(Math.random() * 900) + 1}`;
    const status = calc.due <= 0 ? 'Paid' : Number(form.paid) > 0 ? 'Partial' : 'Due';
    const record = {
      id: nextId('PU'),
      invoice,
      supplier: form.supplier,
      date: form.date,
      category: form.category,
      product: form.product,
      quantity: Number(form.quantity),
      unit: 'Unit',
      unitPrice: Number(form.unitPrice) || 0,
      total: calc.total - (Number(form.transport) || 0),
      transport: Number(form.transport) || 0,
      paid: Number(form.paid) || 0,
      due: calc.due,
      status,
      paymentMethod: form.paymentMethod || '-',
    };
    addPurchase(record);
    toast.success(`Purchase ${invoice} recorded successfully`);
    navigate('/purchases');
  };

  return (
    <div>
      <PageHeader title="New Purchase" subtitle="Record a new purchase from a supplier" breadcrumb={[{ label: 'Purchases', href: '/purchases' }, { label: 'New Purchase' }]} />

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 card p-5 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <SelectInput label="Supplier" required options={suppliers.map((s) => s.name)} value={form.supplier} onChange={update('supplier')} />
            <FormInput label="Date" type="date" required value={form.date} onChange={update('date')} />
            <SelectInput label="Category" required options={CATEGORIES} value={form.category} onChange={update('category')} />
            <FormInput label="Product" required placeholder="Coal (Indonesian)" value={form.product} onChange={update('product')} />
            <FormInput label="Quantity" type="number" required placeholder="25" value={form.quantity} onChange={update('quantity')} />
            <FormInput label="Unit Price (৳)" type="number" placeholder="18500" value={form.unitPrice} onChange={update('unitPrice')} />
            <FormInput label="Transport Cost (৳)" type="number" placeholder="12000" value={form.transport} onChange={update('transport')} />
            <FormInput label="Invoice Number" placeholder="PINV-3022" value={form.invoiceNumber} onChange={update('invoiceNumber')} />
            <SelectInput label="Payment Method" options={PAYMENT_METHODS} value={form.paymentMethod} onChange={update('paymentMethod')} />
            <FormInput label="Paid Amount (৳)" type="number" placeholder="300000" value={form.paid} onChange={update('paid')} />
          </div>
          <div className="flex items-center gap-2 pt-2">
            <button type="submit" className="btn-primary"><Save size={16} /> Save Purchase</button>
            <button type="button" className="btn-outline" onClick={() => setForm(initialForm)}><RotateCcw size={16} /> Reset</button>
          </div>
        </div>

        <div className="card p-5 h-fit">
          <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-4">Purchase Summary</h3>
          <div className="space-y-3">
            <SummaryRow label="Total Amount" value={formatCurrency(calc.total)} bold />
            <SummaryRow label="Paid" value={formatCurrency(Number(form.paid) || 0)} />
            <SummaryRow label="Due" value={formatCurrency(calc.due)} highlight={calc.due > 0 ? 'red' : 'green'} />
          </div>
        </div>
      </form>
    </div>
  );
}

function SummaryRow({ label, value, bold, highlight }) {
  const colorMap = { red: 'text-red-600 dark:text-red-400', green: 'text-emerald-600 dark:text-emerald-400' };
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-slate-500 dark:text-slate-400">{label}</span>
      <span className={`text-sm ${bold ? 'font-bold text-base' : 'font-semibold'} ${highlight ? colorMap[highlight] : 'text-slate-800 dark:text-white'}`}>{value}</span>
    </div>
  );
}
