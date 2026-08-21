import { useState } from 'react';
import toast from 'react-hot-toast';
import { Building2, ReceiptText, Landmark, Bell, Save } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import FormInput from '../../components/common/FormInput';
import SelectInput from '../../components/common/SelectInput';
import { COMPANY } from '../../data/mockData';

const TABS = [
  { key: 'company', label: 'Company', icon: Building2 },
  { key: 'invoice', label: 'Invoice', icon: ReceiptText },
  { key: 'financial', label: 'Financial', icon: Landmark },
  { key: 'notifications', label: 'Notifications', icon: Bell },
];

export default function Settings() {
  const [tab, setTab] = useState('company');
  const [company, setCompany] = useState({ name: COMPANY.name, address: COMPANY.address, phone: COMPANY.phone, email: COMPANY.email });
  const [invoice, setInvoice] = useState({ prefix: COMPANY.invoicePrefix, nextNumber: COMPANY.invoiceNextNumber, footer: COMPANY.invoiceFooter });
  const [financial, setFinancial] = useState({ currency: COMPANY.currency, financialYear: COMPANY.financialYear });
  const [notifications, setNotifications] = useState({ lowStock: true, customerDue: true, supplierDue: true, maintenance: false });

  const save = () => toast.success('Settings saved successfully');

  return (
    <div>
      <PageHeader title="Settings" subtitle="Configure company, invoice, financial and notification preferences" breadcrumb={[{ label: 'Settings' }]} />

      <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-5">
        <div className="card p-2 h-fit">
          {TABS.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`w-full flex items-center gap-2.5 rounded-lg px-3.5 py-2.5 text-sm font-medium transition ${
                tab === t.key ? 'bg-brand-600 text-white' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-navy-700/50'
              }`}
            >
              <t.icon size={16} /> {t.label}
            </button>
          ))}
        </div>

        <div className="card p-5 sm:p-6">
          {tab === 'company' && (
            <div className="space-y-4 max-w-lg">
              <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">Company Information</h3>
              <div className="flex items-center gap-4 mb-2">
                <div className="grid place-items-center h-16 w-16 rounded-xl bg-brand-600 text-white text-xl font-extrabold">{COMPANY.logoInitials}</div>
                <button className="btn-outline" onClick={() => toast.success('Logo upload (demo)')}>Upload Logo</button>
              </div>
              <FormInput label="Company Name" value={company.name} onChange={(e) => setCompany((c) => ({ ...c, name: e.target.value }))} />
              <FormInput label="Address" value={company.address} onChange={(e) => setCompany((c) => ({ ...c, address: e.target.value }))} />
              <FormInput label="Phone" value={company.phone} onChange={(e) => setCompany((c) => ({ ...c, phone: e.target.value }))} />
              <FormInput label="Email" type="email" value={company.email} onChange={(e) => setCompany((c) => ({ ...c, email: e.target.value }))} />
              <button className="btn-primary mt-2" onClick={save}><Save size={15} /> Save Company Info</button>
            </div>
          )}

          {tab === 'invoice' && (
            <div className="space-y-4 max-w-lg">
              <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">Invoice Settings</h3>
              <FormInput label="Invoice Prefix" value={invoice.prefix} onChange={(e) => setInvoice((v) => ({ ...v, prefix: e.target.value }))} />
              <FormInput label="Next Invoice Number" type="number" value={invoice.nextNumber} onChange={(e) => setInvoice((v) => ({ ...v, nextNumber: e.target.value }))} />
              <div>
                <label className="label-base">Invoice Footer</label>
                <textarea
                  className="input-base min-h-[90px]"
                  value={invoice.footer}
                  onChange={(e) => setInvoice((v) => ({ ...v, footer: e.target.value }))}
                />
              </div>
              <button className="btn-primary mt-2" onClick={save}><Save size={15} /> Save Invoice Settings</button>
            </div>
          )}

          {tab === 'financial' && (
            <div className="space-y-4 max-w-lg">
              <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">Financial Settings</h3>
              <SelectInput label="Currency" options={['৳ Bangladeshi Taka', '$ US Dollar', '€ Euro']} value="৳ Bangladeshi Taka" onChange={() => {}} />
              <FormInput label="Financial Year" value={financial.financialYear} onChange={(e) => setFinancial((v) => ({ ...v, financialYear: e.target.value }))} />
              <button className="btn-primary mt-2" onClick={save}><Save size={15} /> Save Financial Settings</button>
            </div>
          )}

          {tab === 'notifications' && (
            <div className="space-y-1 max-w-lg">
              <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-3">Notification Preferences</h3>
              <ToggleRow label="Low Stock Alert" description="Get notified when inventory falls below reorder level" checked={notifications.lowStock} onChange={() => setNotifications((n) => ({ ...n, lowStock: !n.lowStock }))} />
              <ToggleRow label="Customer Due Alert" description="Get notified about overdue customer payments" checked={notifications.customerDue} onChange={() => setNotifications((n) => ({ ...n, customerDue: !n.customerDue }))} />
              <ToggleRow label="Supplier Due Alert" description="Get notified about upcoming supplier payments" checked={notifications.supplierDue} onChange={() => setNotifications((n) => ({ ...n, supplierDue: !n.supplierDue }))} />
              <ToggleRow label="Maintenance Alert" description="Get notified about scheduled kiln maintenance" checked={notifications.maintenance} onChange={() => setNotifications((n) => ({ ...n, maintenance: !n.maintenance }))} />
              <button className="btn-primary mt-4" onClick={save}><Save size={15} /> Save Preferences</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ToggleRow({ label, description, checked, onChange }) {
  return (
    <div className="flex items-center justify-between py-3.5 border-b border-slate-100 dark:border-navy-700 last:border-0">
      <div>
        <p className="text-sm font-medium text-slate-700 dark:text-slate-200">{label}</p>
        <p className="text-xs text-slate-400 mt-0.5">{description}</p>
      </div>
      <button
        onClick={onChange}
        className={`relative h-6 w-11 rounded-full transition-colors shrink-0 ${checked ? 'bg-brand-600' : 'bg-slate-200 dark:bg-navy-600'}`}
      >
        <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${checked ? 'translate-x-5' : 'translate-x-0.5'}`} />
      </button>
    </div>
  );
}
