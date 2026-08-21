import { useState } from 'react';
import toast from 'react-hot-toast';
import {
  Factory, ShoppingCart, ShoppingBag, Boxes, Wallet, TrendingUp,
  FileText, Download, Printer, FileSpreadsheet, Search,
} from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import FormInput from '../../components/common/FormInput';
import SearchBar from '../../components/common/SearchBar';

const REPORT_GROUPS = [
  {
    title: 'Production Reports', icon: Factory, accent: 'brand',
    reports: ['Daily Production', 'Monthly Production', 'Kiln-wise Production', 'Damaged Brick Report'],
  },
  {
    title: 'Sales Reports', icon: ShoppingCart, accent: 'green',
    reports: ['Daily Sales', 'Monthly Sales', 'Customer-wise Sales'],
  },
  {
    title: 'Purchase Reports', icon: ShoppingBag, accent: 'amber',
    reports: ['Purchase Summary', 'Supplier-wise Purchase', 'Coal Purchase'],
  },
  {
    title: 'Stock Reports', icon: Boxes, accent: 'navy',
    reports: ['Current Stock', 'Stock Movement', 'Damaged Stock'],
  },
  {
    title: 'Finance Reports', icon: Wallet, accent: 'red',
    reports: ['Income', 'Expense', 'Customer Due', 'Supplier Due'],
  },
  {
    title: 'Profit Reports', icon: TrendingUp, accent: 'green',
    reports: ['Daily Profit', 'Monthly Profit', 'Yearly Profit'],
  },
];

const accentMap = {
  brand: 'bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-400',
  green: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400',
  amber: 'bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400',
  red: 'bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400',
  navy: 'bg-navy-100 text-navy-700 dark:bg-navy-700 dark:text-navy-200',
};

export default function Reports() {
  const [search, setSearch] = useState('');
  const [activeReport, setActiveReport] = useState(null);
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const filteredGroups = REPORT_GROUPS.map((g) => ({
    ...g,
    reports: g.reports.filter((r) => r.toLowerCase().includes(search.toLowerCase())),
  })).filter((g) => g.reports.length > 0);

  return (
    <div>
      <PageHeader title="Reports Center" subtitle="Generate, filter and export business reports" breadcrumb={[{ label: 'Reports' }]} />

      <div className="card p-4 sm:p-5 mb-6">
        <SearchBar value={search} onChange={setSearch} placeholder="Search reports..." className="sm:w-80" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filteredGroups.map((group) => (
          <div key={group.title} className="card p-5">
            <div className="flex items-center gap-2.5 mb-4">
              <div className={`rounded-lg p-2 ${accentMap[group.accent]}`}>
                <group.icon size={17} />
              </div>
              <h3 className="text-sm font-semibold text-slate-800 dark:text-white">{group.title}</h3>
            </div>
            <div className="space-y-1.5">
              {group.reports.map((r) => (
                <button
                  key={r}
                  onClick={() => { setActiveReport(r); }}
                  className="w-full flex items-center justify-between rounded-lg px-3 py-2.5 text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-navy-700/50 transition text-left"
                >
                  <span className="flex items-center gap-2"><FileText size={14} className="text-slate-400" /> {r}</span>
                  <span className="text-xs text-brand-600 dark:text-brand-400 font-medium">Open →</span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {activeReport && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" onClick={() => setActiveReport(null)} />
          <div className="relative w-full max-w-2xl rounded-xl bg-white dark:bg-navy-800 shadow-2xl border border-slate-200 dark:border-navy-700 animate-slide-in">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-navy-700 px-5 py-4">
              <h3 className="text-base font-semibold text-slate-800 dark:text-white">{activeReport}</h3>
              <button onClick={() => setActiveReport(null)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">✕</button>
            </div>
            <div className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <FormInput label="From Date" type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} />
                <FormInput label="To Date" type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} />
              </div>
              <div className="relative">
                <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input placeholder="Search within report..." className="input-base pl-9" />
              </div>
              <div className="rounded-lg border border-dashed border-slate-200 dark:border-navy-600 p-8 text-center">
                <FileSpreadsheet size={28} className="mx-auto text-slate-300 dark:text-slate-600 mb-2" />
                <p className="text-sm text-slate-400">Report preview will render here based on selected filters</p>
              </div>
              <div className="flex items-center justify-end gap-2 pt-2">
                <button className="btn-outline" onClick={() => toast.success('Report printed (demo)')}><Printer size={15} /> Print</button>
                <button className="btn-outline" onClick={() => toast.success('Exported to Excel (demo)')}><FileSpreadsheet size={15} /> Export Excel</button>
                <button className="btn-primary" onClick={() => toast.success('Exported to PDF (demo)')}><Download size={15} /> Export PDF</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
