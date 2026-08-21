import { createContext, useContext, useState } from 'react';
import * as MOCK from '../data/mockData';

const DataContext = createContext(null);

let idCounter = 9000;
export const nextId = (prefix) => `${prefix}-${idCounter++}`;

export function DataProvider({ children }) {
  const [production, setProduction] = useState(MOCK.PRODUCTION_HISTORY);
  const [kilns, setKilns] = useState(MOCK.KILNS);
  const [inventory, setInventory] = useState(MOCK.INVENTORY_ITEMS);
  const [movements, setMovements] = useState(MOCK.STOCK_MOVEMENTS);
  const [sales, setSales] = useState(MOCK.SALES_HISTORY);
  const [customers, setCustomers] = useState(MOCK.CUSTOMERS);
  const [purchases, setPurchases] = useState(MOCK.PURCHASE_HISTORY);
  const [suppliers, setSuppliers] = useState(MOCK.SUPPLIERS);
  const [vehicles, setVehicles] = useState(MOCK.VEHICLES);
  const [drivers, setDrivers] = useState(MOCK.DRIVERS);
  const [trips, setTrips] = useState(MOCK.TRIPS);
  const [expenses, setExpenses] = useState(MOCK.EXPENSES);
  const [income, setIncome] = useState(MOCK.INCOME_RECORDS);
  const [payments, setPayments] = useState(MOCK.PAYMENTS);
  const [users, setUsers] = useState(MOCK.USERS);
  const [activities, setActivities] = useState(MOCK.RECENT_ACTIVITIES);

  const addActivity = (text, type = 'general') => {
    setActivities((prev) => [{ id: Date.now(), text, time: 'Just now', type }, ...prev].slice(0, 12));
  };

  // ---- Production ----
  const addProduction = (record) => {
    setProduction((prev) => [record, ...prev]);
    addActivity(`Production added to ${record.kiln} (${record.produced.toLocaleString()} bricks)`, 'production');
  };
  const updateProduction = (id, updates) => setProduction((prev) => prev.map((p) => (p.id === id ? { ...p, ...updates } : p)));
  const deleteProduction = (id) => setProduction((prev) => prev.filter((p) => p.id !== id));

  // ---- Sales ----
  const addSale = (record) => {
    setSales((prev) => [record, ...prev]);
    addActivity(`${record.customer} purchased ${record.quantity.toLocaleString()} bricks`, 'sale');
  };
  const updateSale = (id, updates) => setSales((prev) => prev.map((s) => (s.id === id ? { ...s, ...updates } : s)));
  const deleteSale = (id) => setSales((prev) => prev.filter((s) => s.id !== id));

  // ---- Purchases ----
  const addPurchase = (record) => {
    setPurchases((prev) => [record, ...prev]);
    addActivity(`${record.product} purchased from ${record.supplier}`, 'purchase');
  };
  const deletePurchase = (id) => setPurchases((prev) => prev.filter((p) => p.id !== id));

  // ---- Inventory ----
  const adjustStock = (itemId, newQty, note) => {
    setInventory((prev) => prev.map((i) => (i.id === itemId ? { ...i, current: newQty } : i)));
    addActivity(`Stock adjustment made: ${note}`, 'stock');
  };

  // ---- Customers / Suppliers ----
  const addCustomer = (record) => setCustomers((prev) => [record, ...prev]);
  const addSupplier = (record) => setSuppliers((prev) => [record, ...prev]);

  // ---- Transport ----
  const addVehicle = (record) => setVehicles((prev) => [record, ...prev]);
  const addDriver = (record) => setDrivers((prev) => [record, ...prev]);
  const addTrip = (record) => {
    setTrips((prev) => [record, ...prev]);
    addActivity(`Transport trip scheduled to ${record.to}`, 'transport');
  };

  // ---- Finance ----
  const addExpense = (record) => {
    setExpenses((prev) => [record, ...prev]);
    addActivity(`Expense ৳${record.amount.toLocaleString()} added (${record.category})`, 'expense');
  };
  const addIncomeRecord = (record) => setIncome((prev) => [record, ...prev]);
  const addPayment = (record) => {
    setPayments((prev) => [record, ...prev]);
    addActivity(`Payment ${record.type.toLowerCase()} - ৳${record.amount.toLocaleString()} (${record.party})`, 'payment');
  };

  // ---- Users ----
  const addUser = (record) => setUsers((prev) => [record, ...prev]);
  const updateUser = (id, updates) => setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, ...updates } : u)));
  const deleteUser = (id) => setUsers((prev) => prev.filter((u) => u.id !== id));

  const value = {
    production, addProduction, updateProduction, deleteProduction,
    kilns, setKilns,
    inventory, setInventory, adjustStock,
    movements, setMovements,
    sales, addSale, updateSale, deleteSale,
    customers, addCustomer,
    purchases, addPurchase, deletePurchase,
    suppliers, addSupplier,
    vehicles, addVehicle,
    drivers, addDriver,
    trips, addTrip,
    expenses, addExpense,
    income, addIncomeRecord,
    payments, addPayment,
    users, addUser, updateUser, deleteUser,
    activities, addActivity,
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used within DataProvider');
  return ctx;
}
