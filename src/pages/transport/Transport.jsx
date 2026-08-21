import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Truck, Users as UsersIcon, Route, Fuel, Plus } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import StatCard from '../../components/common/StatCard';
import FilterBar from '../../components/common/FilterBar';
import SearchBar from '../../components/common/SearchBar';
import DataTable from '../../components/common/DataTable';
import StatusBadge from '../../components/common/StatusBadge';
import Modal from '../../components/common/Modal';
import FormInput from '../../components/common/FormInput';
import SelectInput from '../../components/common/SelectInput';
import { formatCurrency, formatDate, formatNumber } from '../../utils/format';
import { useData, nextId } from '../../context/DataContext';

const TABS = [
  { key: 'overview', label: 'Overview' },
  { key: 'vehicles', label: 'Vehicles' },
  { key: 'drivers', label: 'Drivers' },
  { key: 'trips', label: 'Trips' },
];

export default function Transport() {
  const [params, setParams] = useSearchParams();
  const activeTab = params.get('tab') || 'overview';
  const setTab = (key) => setParams(key === 'overview' ? {} : { tab: key });

  const { vehicles, drivers, trips, addVehicle, addDriver, addTrip, customers } = useData();
  const [search, setSearch] = useState('');
  const [modal, setModal] = useState(null); // 'vehicle' | 'driver' | 'trip'

  const totalVehicles = vehicles.length;
  const activeVehicles = vehicles.filter((v) => v.status === 'Active' || v.status === 'On Trip').length;
  const totalTrips = trips.length;
  const transportCost = trips.reduce((s, t) => s + t.transportCost, 0);
  const fuelCost = trips.reduce((s, t) => s + t.fuelCost, 0);

  const filteredVehicles = useMemo(() => vehicles.filter((v) => `${v.number} ${v.driver}`.toLowerCase().includes(search.toLowerCase())), [vehicles, search]);
  const filteredDrivers = useMemo(() => drivers.filter((d) => `${d.name} ${d.phone}`.toLowerCase().includes(search.toLowerCase())), [drivers, search]);
  const filteredTrips = useMemo(() => trips.filter((t) => `${t.vehicle} ${t.driver} ${t.customer} ${t.to}`.toLowerCase().includes(search.toLowerCase())), [trips, search]);

  const vehicleColumns = [
    { key: 'number', header: 'Vehicle Number', render: (r) => <span className="font-semibold text-slate-800 dark:text-white">{r.number}</span> },
    { key: 'type', header: 'Type' },
    { key: 'driver', header: 'Driver' },
    { key: 'capacity', header: 'Capacity' },
    { key: 'ownership', header: 'Ownership', render: (r) => <StatusBadge status={r.ownership} /> },
    { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
  ];

  const driverColumns = [
    { key: 'name', header: 'Driver Name', render: (r) => <span className="font-semibold text-slate-800 dark:text-white">{r.name}</span> },
    { key: 'phone', header: 'Phone' },
    { key: 'license', header: 'License' },
    { key: 'vehicle', header: 'Vehicle' },
    { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
  ];

  const tripColumns = [
    { key: 'date', header: 'Date', render: (r) => formatDate(r.date) },
    { key: 'vehicle', header: 'Vehicle' },
    { key: 'driver', header: 'Driver' },
    { key: 'from', header: 'From' },
    { key: 'to', header: 'To' },
    { key: 'customer', header: 'Customer' },
    { key: 'quantity', header: 'Brick Qty', render: (r) => formatNumber(r.quantity) },
    { key: 'fuelCost', header: 'Fuel Cost', render: (r) => formatCurrency(r.fuelCost) },
    { key: 'driverCost', header: 'Driver Cost', render: (r) => formatCurrency(r.driverCost) },
    { key: 'transportCost', header: 'Transport Cost', render: (r) => formatCurrency(r.transportCost) },
    { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
  ];

  return (
    <div>
      <PageHeader
        title="Transport Management"
        subtitle="Manage vehicles, drivers and delivery trips"
        breadcrumb={[{ label: 'Transport' }]}
        actions={
          activeTab === 'vehicles' ? (
            <button className="btn-primary" onClick={() => setModal('vehicle')}><Plus size={16} /> Add Vehicle</button>
          ) : activeTab === 'drivers' ? (
            <button className="btn-primary" onClick={() => setModal('driver')}><Plus size={16} /> Add Driver</button>
          ) : activeTab === 'trips' ? (
            <button className="btn-primary" onClick={() => setModal('trip')}><Plus size={16} /> Add Trip</button>
          ) : null
        }
      />

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
        <StatCard title="Total Vehicles" value={totalVehicles} icon={Truck} accent="brand" />
        <StatCard title="Active Vehicles" value={activeVehicles} icon={Truck} accent="green" />
        <StatCard title="Total Trips" value={totalTrips} icon={Route} accent="navy" />
        <StatCard title="Transport Cost" value={formatCurrency(transportCost)} icon={Route} accent="amber" />
        <StatCard title="Fuel Cost" value={formatCurrency(fuelCost)} icon={Fuel} accent="red" />
      </div>

      <div className="border-b border-slate-200 dark:border-navy-700 mb-5 flex gap-1 overflow-x-auto scrollbar-thin">
        {TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => { setTab(t.key); setSearch(''); }}
            className={`px-4 py-2.5 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
              activeTab === t.key ? 'border-brand-600 text-brand-600 dark:text-brand-400' : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="card p-5">
            <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-4">Fleet Snapshot</h3>
            <DataTable columns={vehicleColumns} data={vehicles.slice(0, 5)} />
          </div>
          <div className="card p-5">
            <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-4">Recent Trips</h3>
            <DataTable columns={tripColumns.slice(0, 6)} data={trips.slice(0, 5)} />
          </div>
        </div>
      )}

      {activeTab === 'vehicles' && (
        <div className="card p-4 sm:p-5">
          <FilterBar className="mb-4">
            <SearchBar value={search} onChange={setSearch} placeholder="Search vehicles or drivers..." className="sm:w-72" />
            <span className="text-xs text-slate-400 sm:ml-auto">{filteredVehicles.length} vehicles</span>
          </FilterBar>
          <DataTable columns={vehicleColumns} data={filteredVehicles} />
        </div>
      )}

      {activeTab === 'drivers' && (
        <div className="card p-4 sm:p-5">
          <FilterBar className="mb-4">
            <SearchBar value={search} onChange={setSearch} placeholder="Search drivers..." className="sm:w-72" />
            <span className="text-xs text-slate-400 sm:ml-auto">{filteredDrivers.length} drivers</span>
          </FilterBar>
          <DataTable columns={driverColumns} data={filteredDrivers} />
        </div>
      )}

      {activeTab === 'trips' && (
        <div className="card p-4 sm:p-5">
          <FilterBar className="mb-4">
            <SearchBar value={search} onChange={setSearch} placeholder="Search trips by vehicle, driver, customer..." className="sm:w-80" />
            <span className="text-xs text-slate-400 sm:ml-auto">{filteredTrips.length} trips</span>
          </FilterBar>
          <DataTable columns={tripColumns} data={filteredTrips} />
        </div>
      )}

      {/* Add Vehicle Modal */}
      <VehicleModal open={modal === 'vehicle'} onClose={() => setModal(null)} onSave={addVehicle} drivers={drivers} />
      {/* Add Driver Modal */}
      <DriverModal open={modal === 'driver'} onClose={() => setModal(null)} onSave={addDriver} vehicles={vehicles} />
      {/* Add Trip Modal */}
      <TripModal open={modal === 'trip'} onClose={() => setModal(null)} onSave={addTrip} vehicles={vehicles} drivers={drivers} customers={customers} />
    </div>
  );
}

function VehicleModal({ open, onClose, onSave, drivers }) {
  const [form, setForm] = useState({ number: '', type: '', driver: '', capacity: '', ownership: '', status: 'Active' });
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Add Vehicle"
      footer={
        <>
          <button className="btn-outline" onClick={onClose}>Cancel</button>
          <button className="btn-primary" onClick={() => {
            if (!form.number || !form.type) { toast.error('Vehicle number and type are required'); return; }
            onSave({ id: nextId('V'), ...form });
            toast.success(`Vehicle ${form.number} added`);
            setForm({ number: '', type: '', driver: '', capacity: '', ownership: '', status: 'Active' });
            onClose();
          }}>Save Vehicle</button>
        </>
      }
    >
      <div className="space-y-4">
        <FormInput label="Vehicle Number" required placeholder="Dhaka-Metro-Ta-11-2233" value={form.number} onChange={(e) => setForm((f) => ({ ...f, number: e.target.value }))} />
        <FormInput label="Vehicle Type" required placeholder="Truck (10 Wheel)" value={form.type} onChange={(e) => setForm((f) => ({ ...f, type: e.target.value }))} />
        <SelectInput label="Driver" options={drivers.map((d) => d.name)} value={form.driver} onChange={(e) => setForm((f) => ({ ...f, driver: e.target.value }))} />
        <FormInput label="Capacity" placeholder="20,000 Bricks" value={form.capacity} onChange={(e) => setForm((f) => ({ ...f, capacity: e.target.value }))} />
        <SelectInput label="Ownership" options={['Company Owned', 'Rented']} value={form.ownership} onChange={(e) => setForm((f) => ({ ...f, ownership: e.target.value }))} />
        <SelectInput label="Status" options={['Active', 'On Trip', 'Maintenance']} value={form.status} onChange={(e) => setForm((f) => ({ ...f, status: e.target.value }))} />
      </div>
    </Modal>
  );
}

function DriverModal({ open, onClose, onSave, vehicles }) {
  const [form, setForm] = useState({ name: '', phone: '', license: '', vehicle: '', status: 'Active' });
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Add Driver"
      footer={
        <>
          <button className="btn-outline" onClick={onClose}>Cancel</button>
          <button className="btn-primary" onClick={() => {
            if (!form.name || !form.phone) { toast.error('Name and phone are required'); return; }
            onSave({ id: nextId('D'), ...form });
            toast.success(`Driver ${form.name} added`);
            setForm({ name: '', phone: '', license: '', vehicle: '', status: 'Active' });
            onClose();
          }}>Save Driver</button>
        </>
      }
    >
      <div className="space-y-4">
        <FormInput label="Driver Name" required value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
        <FormInput label="Phone" required value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} />
        <FormInput label="License Number" value={form.license} onChange={(e) => setForm((f) => ({ ...f, license: e.target.value }))} />
        <SelectInput label="Assigned Vehicle" options={vehicles.map((v) => v.number)} value={form.vehicle} onChange={(e) => setForm((f) => ({ ...f, vehicle: e.target.value }))} />
        <SelectInput label="Status" options={['Active', 'On Trip', 'Off Duty']} value={form.status} onChange={(e) => setForm((f) => ({ ...f, status: e.target.value }))} />
      </div>
    </Modal>
  );
}

function TripModal({ open, onClose, onSave, vehicles, drivers, customers }) {
  const [form, setForm] = useState({ date: '', vehicle: '', driver: '', from: 'Factory - Ashuganj', to: '', customer: '', quantity: '', fuelCost: '', driverCost: '', transportCost: '', status: 'In Transit' });
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Add Trip"
      size="lg"
      footer={
        <>
          <button className="btn-outline" onClick={onClose}>Cancel</button>
          <button className="btn-primary" onClick={() => {
            if (!form.vehicle || !form.driver || !form.to) { toast.error('Vehicle, driver and destination are required'); return; }
            onSave({
              id: nextId('T'), ...form,
              quantity: Number(form.quantity) || 0,
              fuelCost: Number(form.fuelCost) || 0,
              driverCost: Number(form.driverCost) || 0,
              transportCost: Number(form.transportCost) || 0,
            });
            toast.success('Trip added successfully');
            onClose();
          }}>Save Trip</button>
        </>
      }
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormInput label="Date" type="date" value={form.date} onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))} />
        <SelectInput label="Vehicle" required options={vehicles.map((v) => v.number)} value={form.vehicle} onChange={(e) => setForm((f) => ({ ...f, vehicle: e.target.value }))} />
        <SelectInput label="Driver" required options={drivers.map((d) => d.name)} value={form.driver} onChange={(e) => setForm((f) => ({ ...f, driver: e.target.value }))} />
        <SelectInput label="Customer" options={customers.map((c) => c.name)} value={form.customer} onChange={(e) => setForm((f) => ({ ...f, customer: e.target.value }))} />
        <FormInput label="From" value={form.from} onChange={(e) => setForm((f) => ({ ...f, from: e.target.value }))} />
        <FormInput label="To" required value={form.to} onChange={(e) => setForm((f) => ({ ...f, to: e.target.value }))} />
        <FormInput label="Brick Quantity" type="number" value={form.quantity} onChange={(e) => setForm((f) => ({ ...f, quantity: e.target.value }))} />
        <FormInput label="Fuel Cost (৳)" type="number" value={form.fuelCost} onChange={(e) => setForm((f) => ({ ...f, fuelCost: e.target.value }))} />
        <FormInput label="Driver Cost (৳)" type="number" value={form.driverCost} onChange={(e) => setForm((f) => ({ ...f, driverCost: e.target.value }))} />
        <FormInput label="Transport Cost (৳)" type="number" value={form.transportCost} onChange={(e) => setForm((f) => ({ ...f, transportCost: e.target.value }))} />
        <SelectInput label="Status" options={['Scheduled', 'In Transit', 'Completed']} value={form.status} onChange={(e) => setForm((f) => ({ ...f, status: e.target.value }))} />
      </div>
    </Modal>
  );
}
