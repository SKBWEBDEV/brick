import {
  LayoutDashboard, Factory, Flame, Boxes, ShoppingCart, Users, Truck,
  Wallet, TrendingUp, FileBarChart, ShieldCheck, Settings, Building2, ReceiptText,
} from 'lucide-react';

export const NAV_ITEMS = [
  { label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
  {
    label: 'Production', icon: Factory, path: '/production',
    children: [
      { label: 'Production Overview', path: '/production' },
      { label: 'Add Production', path: '/production/add' },
      { label: 'Production History', path: '/production/history' },
    ],
  },
  { label: 'Kilns', icon: Flame, path: '/kilns' },
  {
    label: 'Inventory', icon: Boxes, path: '/inventory',
    children: [
      { label: 'Stock Overview', path: '/inventory' },
      { label: 'Stock Movement', path: '/inventory/movements' },
      { label: 'Stock Adjustment', path: '/inventory?adjust=1' },
    ],
  },
  {
    label: 'Sales', icon: ShoppingCart, path: '/sales',
    children: [
      { label: 'New Sale', path: '/sales/new' },
      { label: 'Sales History', path: '/sales' },
      { label: 'Invoices', path: '/sales/invoices' },
    ],
  },
  { label: 'Customers', icon: Users, path: '/customers' },
  {
    label: 'Purchases', icon: ReceiptText, path: '/purchases',
    children: [
      { label: 'New Purchase', path: '/purchases/new' },
      { label: 'Purchase History', path: '/purchases' },
    ],
  },
  { label: 'Suppliers', icon: Building2, path: '/suppliers' },
  {
    label: 'Transport', icon: Truck, path: '/transport',
    children: [
      { label: 'Vehicles', path: '/transport?tab=vehicles' },
      { label: 'Drivers', path: '/transport?tab=drivers' },
      { label: 'Trips', path: '/transport?tab=trips' },
    ],
  },
  {
    label: 'Finance', icon: Wallet, path: '/finance',
    children: [
      { label: 'Overview', path: '/finance' },
      { label: 'Income', path: '/finance/income' },
      { label: 'Expenses', path: '/finance/expenses' },
      { label: 'Payments', path: '/finance/payments' },
    ],
  },
  { label: 'Profit & Loss', icon: TrendingUp, path: '/profit-loss' },
  { label: 'Reports', icon: FileBarChart, path: '/reports' },
  { label: 'Users & Roles', icon: ShieldCheck, path: '/users' },
  { label: 'Settings', icon: Settings, path: '/settings' },
];
