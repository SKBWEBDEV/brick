import { useParams, Navigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Printer, Download, ArrowLeft, Phone, Mail, MapPin } from 'lucide-react';
import { COMPANY, CUSTOMERS } from '../../data/mockData';
import { formatCurrency, formatDate, formatNumber } from '../../utils/format';
import { useData } from '../../context/DataContext';
import StatusBadge from '../../components/common/StatusBadge';

export default function InvoiceDetail() {
  const { id } = useParams();
  const { sales, customers } = useData();
  const sale = sales.find((s) => s.id === id);

  if (!sale) return <Navigate to="/sales/invoices" replace />;

  const customer = customers.find((c) => c.name === sale.customer) || CUSTOMERS.find((c) => c.name === sale.customer);

  const handlePrint = () => window.print();
  const handleDownload = () => toast.success('Invoice PDF downloaded (demo)');

  return (
    <div>
      <div className="flex items-center justify-between mb-5 print:hidden">
        <Link to="/sales/invoices" className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-brand-600 dark:text-slate-400 dark:hover:text-brand-400">
          <ArrowLeft size={16} /> Back to Invoices
        </Link>
        <div className="flex items-center gap-2">
          <button onClick={handlePrint} className="btn-outline"><Printer size={15} /> Print Invoice</button>
          <button onClick={handleDownload} className="btn-primary"><Download size={15} /> Download PDF</button>
        </div>
      </div>

      <div className="card p-6 sm:p-10 max-w-4xl mx-auto print:shadow-none print:border-none" id="invoice-print-area">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between gap-6 pb-6 border-b-2 border-slate-800 dark:border-navy-600">
          <div className="flex items-start gap-3">
            <div className="grid place-items-center h-14 w-14 rounded-xl bg-brand-600 text-white text-lg font-extrabold shrink-0">
              {COMPANY.logoInitials}
            </div>
            <div>
              <h1 className="text-lg font-extrabold text-slate-800 dark:text-white">{COMPANY.name}</h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-1"><MapPin size={11} /> {COMPANY.address}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 flex items-center gap-1"><Phone size={11} /> {COMPANY.phone}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 flex items-center gap-1"><Mail size={11} /> {COMPANY.email}</p>
            </div>
          </div>
          <div className="text-left sm:text-right">
            <h2 className="text-2xl font-extrabold text-slate-800 dark:text-white tracking-tight">INVOICE</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Invoice No: <span className="font-semibold text-slate-700 dark:text-slate-200">{sale.invoice}</span></p>
            <p className="text-sm text-slate-500 dark:text-slate-400">Date: <span className="font-semibold text-slate-700 dark:text-slate-200">{formatDate(sale.date)}</span></p>
            <div className="mt-2"><StatusBadge status={sale.status} /></div>
          </div>
        </div>

        {/* Bill to */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-6 border-b border-slate-200 dark:border-navy-700">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400 mb-1.5">Billed To</p>
            <p className="text-sm font-bold text-slate-800 dark:text-white">{sale.customer}</p>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">{customer?.phone || '—'}</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">{customer?.address || '—'}</p>
          </div>
          <div className="sm:text-right">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400 mb-1.5">Payment Method</p>
            <p className="text-sm font-medium text-slate-700 dark:text-slate-200">{sale.paymentMethod}</p>
          </div>
        </div>

        {/* Line items */}
        <div className="py-6">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-navy-700 text-left">
                <th className="pb-2 font-semibold text-slate-500 dark:text-slate-400 text-xs uppercase">Product</th>
                <th className="pb-2 font-semibold text-slate-500 dark:text-slate-400 text-xs uppercase text-right">Quantity</th>
                <th className="pb-2 font-semibold text-slate-500 dark:text-slate-400 text-xs uppercase text-right">Unit Price</th>
                <th className="pb-2 font-semibold text-slate-500 dark:text-slate-400 text-xs uppercase text-right">Total</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-slate-100 dark:border-navy-700/60">
                <td className="py-3 font-medium text-slate-800 dark:text-white">{sale.brickType}</td>
                <td className="py-3 text-right text-slate-600 dark:text-slate-300">{formatNumber(sale.quantity)} Pcs</td>
                <td className="py-3 text-right text-slate-600 dark:text-slate-300">৳ {sale.unitPrice}</td>
                <td className="py-3 text-right font-medium text-slate-800 dark:text-white">{formatCurrency(sale.subtotal)}</td>
              </tr>
            </tbody>
          </table>

          <div className="flex justify-end mt-4">
            <div className="w-full sm:w-72 space-y-2">
              <div className="flex justify-between text-sm text-slate-500 dark:text-slate-400"><span>Subtotal</span><span>{formatCurrency(sale.subtotal)}</span></div>
              <div className="flex justify-between text-sm text-slate-500 dark:text-slate-400"><span>Discount</span><span>- {formatCurrency(sale.discount)}</span></div>
              <div className="flex justify-between text-sm text-slate-500 dark:text-slate-400"><span>Transport</span><span>+ {formatCurrency(sale.transport)}</span></div>
              <div className="flex justify-between text-base font-bold text-slate-800 dark:text-white border-t border-slate-200 dark:border-navy-700 pt-2"><span>Grand Total</span><span>{formatCurrency(sale.total)}</span></div>
              <div className="flex justify-between text-sm text-slate-500 dark:text-slate-400"><span>Paid</span><span>{formatCurrency(sale.paid)}</span></div>
              <div className="flex justify-between text-sm font-semibold text-red-500"><span>Due</span><span>{formatCurrency(sale.due)}</span></div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex flex-col sm:flex-row justify-between items-end gap-8 pt-8 mt-6 border-t border-slate-200 dark:border-navy-700">
          <p className="text-xs text-slate-400 max-w-sm">{COMPANY.invoiceFooter}</p>
          <div className="text-center">
            <div className="w-40 border-b border-slate-400 dark:border-navy-600 mb-1.5 h-10" />
            <p className="text-xs text-slate-500 dark:text-slate-400">Authorized Signature</p>
          </div>
        </div>
      </div>
    </div>
  );
}
