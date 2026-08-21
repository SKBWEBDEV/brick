import { useParams, Navigate, Link } from 'react-router-dom';
import { ArrowLeft, Phone, MapPin, Briefcase } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import StatCard from '../../components/common/StatCard';
import DataTable from '../../components/common/DataTable';
import StatusBadge from '../../components/common/StatusBadge';
import { formatCurrency, formatDate } from '../../utils/format';
import { useData } from '../../context/DataContext';

export default function CustomerDetail() {
  const { id } = useParams();
  const { customers, sales, payments } = useData();
  const customer = customers.find((c) => c.id === id);

  if (!customer) return <Navigate to="/customers" replace />;

  const customerSales = sales.filter((s) => s.customer === customer.name);
  const customerPayments = payments.filter((p) => p.party === customer.name);

  const ledger = [
    ...customerSales.map((s) => ({ date: s.date, desc: `Sale — ${s.invoice}`, debit: s.total, credit: s.paid })),
    ...customerPayments.map((p) => ({ date: p.date, desc: `Payment received — ${p.reference}`, debit: 0, credit: p.amount })),
  ].sort((a, b) => new Date(b.date) - new Date(a.date));

  const salesColumns = [
    { key: 'invoice', header: 'Invoice' },
    { key: 'date', header: 'Date', render: (r) => formatDate(r.date) },
    { key: 'brickType', header: 'Brick Type' },
    { key: 'total', header: 'Total', render: (r) => formatCurrency(r.total) },
    { key: 'due', header: 'Due', render: (r) => <span className={r.due > 0 ? 'text-red-500' : ''}>{formatCurrency(r.due)}</span> },
    { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
  ];

  const paymentColumns = [
    { key: 'date', header: 'Date', render: (r) => formatDate(r.date) },
    { key: 'reference', header: 'Reference' },
    { key: 'paymentMethod', header: 'Method' },
    { key: 'amount', header: 'Amount', render: (r) => formatCurrency(r.amount) },
  ];

  const ledgerColumns = [
    { key: 'date', header: 'Date', render: (r) => formatDate(r.date) },
    { key: 'desc', header: 'Description' },
    { key: 'debit', header: 'Debit (৳)', render: (r) => (r.debit ? formatCurrency(r.debit) : '-') },
    { key: 'credit', header: 'Credit (৳)', render: (r) => (r.credit ? formatCurrency(r.credit) : '-') },
  ];

  return (
    <div>
      <PageHeader title={customer.name} subtitle={customer.business} breadcrumb={[{ label: 'Customers', href: '/customers' }, { label: customer.name }]} actions={<StatusBadge status={customer.status} />} />

      <div className="card p-5 mb-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
          <div className="flex items-center gap-2"><Phone size={14} className="text-slate-400" /> {customer.phone}</div>
          <div className="flex items-center gap-2"><Briefcase size={14} className="text-slate-400" /> {customer.business}</div>
          <div className="flex items-center gap-2"><MapPin size={14} className="text-slate-400" /> {customer.address}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <StatCard title="Total Purchase" value={formatCurrency(customer.totalPurchase)} accent="brand" />
        <StatCard title="Total Paid" value={formatCurrency(customer.totalPaid)} accent="green" />
        <StatCard title="Total Due" value={formatCurrency(customer.totalDue)} accent="red" />
      </div>

      <div className="card p-5 mb-6">
        <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-4">Sales History</h3>
        <DataTable columns={salesColumns} data={customerSales} emptyMessage="No sales recorded for this customer yet" />
      </div>

      <div className="card p-5 mb-6">
        <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-4">Payment History</h3>
        <DataTable columns={paymentColumns} data={customerPayments} emptyMessage="No payments recorded for this customer yet" />
      </div>

      <div className="card p-5">
        <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-4">Ledger</h3>
        <DataTable columns={ledgerColumns} data={ledger.map((l, i) => ({ ...l, id: i }))} emptyMessage="No ledger entries yet" />
      </div>

      <div className="mt-4">
        <Link to="/customers" className="flex items-center gap-1.5 text-sm text-brand-600 dark:text-brand-400 hover:underline w-fit"><ArrowLeft size={14} /> Back to Customers</Link>
      </div>
    </div>
  );
}
