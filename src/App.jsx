import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { ThemeProvider } from './context/ThemeContext';
import { DataProvider } from './context/DataContext';
import MainLayout from './components/layout/MainLayout';

import Dashboard from './pages/dashboard/Dashboard';

import ProductionOverview from './pages/production/ProductionOverview';
import AddProduction from './pages/production/AddProduction';
import ProductionHistory from './pages/production/ProductionHistory';

import Kilns from './pages/kilns/Kilns';
import KilnDetail from './pages/kilns/KilnDetail';

import Inventory from './pages/inventory/Inventory';
import StockMovement from './pages/inventory/StockMovement';

import Sales from './pages/sales/Sales';
import NewSale from './pages/sales/NewSale';
import Invoices from './pages/sales/Invoices';
import InvoiceDetail from './pages/sales/InvoiceDetail';

import Customers from './pages/customers/Customers';
import CustomerDetail from './pages/customers/CustomerDetail';

import Purchases from './pages/purchases/Purchases';
import NewPurchase from './pages/purchases/NewPurchase';

import Suppliers from './pages/suppliers/Suppliers';
import SupplierDetail from './pages/suppliers/SupplierDetail';

import Transport from './pages/transport/Transport';

import FinanceOverview from './pages/finance/FinanceOverview';
import Income from './pages/finance/Income';
import Expenses from './pages/finance/Expenses';
import Payments from './pages/finance/Payments';

import ProfitLoss from './pages/profitloss/ProfitLoss';
import Reports from './pages/reports/Reports';

import Users from './pages/users/Users';
import Roles from './pages/users/Roles';

import SettingsPage from './pages/settings/Settings';

function App() {
  return (
    <ThemeProvider>
      <DataProvider>
        <BrowserRouter>
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 3000,
              style: {
                borderRadius: '10px',
                fontSize: '13px',
              },
            }}
          />
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />

            <Route element={<MainLayout />}>
              <Route path="/dashboard" element={<Dashboard />} />

              <Route path="/production" element={<ProductionOverview />} />
              <Route path="/production/add" element={<AddProduction />} />
              <Route path="/production/history" element={<ProductionHistory />} />

              <Route path="/kilns" element={<Kilns />} />
              <Route path="/kilns/:id" element={<KilnDetail />} />

              <Route path="/inventory" element={<Inventory />} />
              <Route path="/inventory/movements" element={<StockMovement />} />

              <Route path="/sales" element={<Sales />} />
              <Route path="/sales/new" element={<NewSale />} />
              <Route path="/sales/invoices" element={<Invoices />} />
              <Route path="/sales/invoices/:id" element={<InvoiceDetail />} />

              <Route path="/customers" element={<Customers />} />
              <Route path="/customers/:id" element={<CustomerDetail />} />

              <Route path="/purchases" element={<Purchases />} />
              <Route path="/purchases/new" element={<NewPurchase />} />

              <Route path="/suppliers" element={<Suppliers />} />
              <Route path="/suppliers/:id" element={<SupplierDetail />} />

              <Route path="/transport" element={<Transport />} />

              <Route path="/finance" element={<FinanceOverview />} />
              <Route path="/finance/income" element={<Income />} />
              <Route path="/finance/expenses" element={<Expenses />} />
              <Route path="/finance/payments" element={<Payments />} />

              <Route path="/profit-loss" element={<ProfitLoss />} />
              <Route path="/reports" element={<Reports />} />

              <Route path="/users" element={<Users />} />
              <Route path="/roles" element={<Roles />} />

              <Route path="/settings" element={<SettingsPage />} />
            </Route>

            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </BrowserRouter>
      </DataProvider>
    </ThemeProvider>
  );
}

export default App;
