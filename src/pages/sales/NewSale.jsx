import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Save, RotateCcw } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import FormInput from '../../components/common/FormInput';
import SelectInput from '../../components/common/SelectInput';
import { CUSTOMERS, BRICK_TYPES } from '../../data/mockData';
import { formatCurrency, todayISO } from '../../utils/format';
import { useData, nextId } from '../../context/DataContext';

const PAYMENT_METHODS = ['Cash', 'Bank Transfer', 'bKash', 'Nagad', 'Cheque'];

const initialForm = {
  customer: '',
  date: todayISO(),
  brickType: '',
  quantity: '',
  unitPrice: '',
  discount: '',
  transport: '',
  paid: '',
  paymentMethod: '',
};

export default function NewSale() {
  const { addSale, customers } = useData();
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const calc = useMemo(() => {
    const qty = Number(form.quantity) || 0;
    const price = Number(form.unitPrice) || 0;
    const discount = Number(form.discount) || 0;
    const transport = Number(form.transport) || 0;
    const paid = Number(form.paid) || 0;
    const subtotal = qty * price;
    const grandTotal = subtotal - discount + transport;
    const due = Math.max(grandTotal - paid, 0);
    return { subtotal, grandTotal, due };
  }, [form]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.customer || !form.brickType || !form.quantity || !form.unitPrice) {
      toast.error('Please fill in all required fields');
      return;
    }
    const invoiceNum = `INV-${1041 + Math.floor(Math.random() * 900) + 1}`;
    const status = calc.due <= 0 ? 'Paid' : Number(form.paid) > 0 ? 'Partial' : 'Due';
    const record = {
      id: nextId('SL'),
      invoice: invoiceNum,
      customer: form.customer,
      date: form.date,
      brickType: form.brickType,
      quantity: Number(form.quantity),
      unitPrice: Number(form.unitPrice),
      subtotal: calc.subtotal,
      discount: Number(form.discount) || 0,
      transport: Number(form.transport) || 0,
      total: calc.grandTotal,
      paid: Number(form.paid) || 0,
      due: calc.due,
      status,
      paymentMethod: form.paymentMethod || '-',
    };
    addSale(record);
    toast.success(`Sale recorded — invoice ${invoiceNum} created`);
    navigate('/sales');
  };

  return (
    <div>
      <PageHeader title="New Sale" subtitle="Create a new sales invoice with automatic totals" breadcrumb={[{ label: 'Sales', href: '/sales' }, { label: 'New Sale' }]} />

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 card p-5 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <SelectInput label="Customer" required options={customers.map((c) => c.name)} value={form.customer} onChange={update('customer')} />
            <FormInput label="Date" type="date" required value={form.date} onChange={update('date')} />
            <SelectInput label="Brick Type" required options={BRICK_TYPES} value={form.brickType} onChange={update('brickType')} />
            <FormInput label="Quantity (Pcs)" type="number" required placeholder="20000" value={form.quantity} onChange={update('quantity')} />
            <FormInput label="Unit Price (৳)" type="number" step="0.1" required placeholder="12.5" value={form.unitPrice} onChange={update('unitPrice')} />
            <FormInput label="Discount (৳)" type="number" placeholder="5000" value={form.discount} onChange={update('discount')} />
            <FormInput label="Transport Charge (৳)" type="number" placeholder="8000" value={form.transport} onChange={update('transport')} />
            <SelectInput label="Payment Method" options={PAYMENT_METHODS} value={form.paymentMethod} onChange={update('paymentMethod')} />
          </div>
          <div className="border-t border-slate-100 dark:border-navy-700 pt-5">
            <FormInput label="Paid Amount (৳)" type="number" placeholder="200000" value={form.paid} onChange={update('paid')} />
          </div>
          <div className="flex items-center gap-2 pt-2">
            <button type="submit" className="btn-primary"><Save size={16} /> Save Sale</button>
            <button type="button" className="btn-outline" onClick={() => setForm(initialForm)}><RotateCcw size={16} /> Reset</button>
          </div>
        </div>

        <div className="card p-5 h-fit">
          <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-4">Invoice Summary</h3>
          <div className="space-y-3">
            <SummaryRow label="Subtotal" value={formatCurrency(calc.subtotal)} />
            <SummaryRow label="Discount" value={`- ${formatCurrency(Number(form.discount) || 0)}`} />
            <SummaryRow label="Transport" value={`+ ${formatCurrency(Number(form.transport) || 0)}`} />
            <div className="border-t border-slate-100 dark:border-navy-700 pt-3">
              <SummaryRow label="Grand Total" value={formatCurrency(calc.grandTotal)} bold />
            </div>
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
