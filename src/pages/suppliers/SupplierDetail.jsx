import { useParams, Navigate, Link } from 'react-router-dom';
import { ArrowLeft, Phone, MapPin, Tag } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import StatCard from '../../components/common/StatCard';
import DataTable from '../../components/common/DataTable';
import StatusBadge from '../../components/common/StatusBadge';
import { formatCurrency, formatDate } from '../../utils/format';
import { useData } from '../../context/DataContext';

export default function SupplierDetail() {
  const { id } = useParams();
  const { suppliers, purchases, payments } = useData();
  const supplier = suppliers.find((s) => s.id === id);

  if (!supplier) return <Navigate to="/suppliers" replace />;

  const supplierPurchases = purchases.filter((p) => p.supplier === supplier.name);
  const supplierPayments = payments.filter((p) => p.party === supplier.name);

  const ledger = [
    ...supplierPurchases.map((p) => ({ date: p.date, desc: `Purchase — ${p.invoice}`, credit: p.total, debit: p.paid })),
    ...supplierPayments.map((p) => ({ date: p.date, desc: `Payment made — ${p.reference}`, credit: 0, debit: p.amount })),
  ].sort((a, b) => new Date(b.date) - new Date(a.date));

  const purchaseColumns = [
    { key: 'invoice', header: 'Invoice' },
    { key: 'date', header: 'Date', render: (r) => formatDate(r.date) },
    { key: 'product', header: 'Product' },
    { key: 'total', header: 'Amount', render: (r) => formatCurrency(r.total) },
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
    { key: 'debit', header: 'Paid (৳)', render: (r) => (r.debit ? formatCurrency(r.debit) : '-') },
    { key: 'credit', header: 'Purchase (৳)', render: (r) => (r.credit ? formatCurrency(r.credit) : '-') },
  ];

  return (
    <div>
      <PageHeader title={supplier.name} subtitle={supplier.category} breadcrumb={[{ label: 'Suppliers', href: '/suppliers' }, { label: supplier.name }]} actions={<StatusBadge status={supplier.status} />} />

      <div className="card p-5 mb-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
          <div className="flex items-center gap-2"><Phone size={14} className="text-slate-400" /> {supplier.phone}</div>
          <div className="flex items-center gap-2"><Tag size={14} className="text-slate-400" /> {supplier.category}</div>
          <div className="flex items-center gap-2"><MapPin size={14} className="text-slate-400" /> {supplier.address}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <StatCard title="Total Purchase" value={formatCurrency(supplier.totalPurchase)} accent="brand" />
        <StatCard title="Total Paid" value={formatCurrency(supplier.totalPaid)} accent="green" />
        <StatCard title="Total Due" value={formatCurrency(supplier.totalDue)} accent="red" />
      </div>

      <div className="card p-5 mb-6">
        <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-4">Purchase History</h3>
        <DataTable columns={purchaseColumns} data={supplierPurchases} emptyMessage="No purchases recorded for this supplier yet" />
      </div>

      <div className="card p-5 mb-6">
        <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-4">Payment History</h3>
        <DataTable columns={paymentColumns} data={supplierPayments} emptyMessage="No payments recorded for this supplier yet" />
      </div>

      <div className="card p-5">
        <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-4">Ledger</h3>
        <DataTable columns={ledgerColumns} data={ledger.map((l, i) => ({ ...l, id: i }))} emptyMessage="No ledger entries yet" />
      </div>

      <div className="mt-4">
        <Link to="/suppliers" className="flex items-center gap-1.5 text-sm text-brand-600 dark:text-brand-400 hover:underline w-fit"><ArrowLeft size={14} /> Back to Suppliers</Link>
      </div>
    </div>
  );
}
