import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'sonner';
import { LanguageProvider } from './contexts/LanguageContext';
import { CartProvider } from './contexts/CartContext';
import { Navbar } from './components/Navbar';
import { AdminLayout } from './components/AdminLayout';
import { LandingPage } from './pages/LandingPage';
import { MenuPage } from './pages/MenuPage';
import { CartPage } from './pages/CartPage';
import { ReservationPage } from './pages/ReservationPage';
import { LoginPage } from './pages/LoginPage';
import { DashboardPage } from './pages/admin/DashboardPage';
import { OrdersPage } from './pages/admin/OrdersPage';
import { AnalyticsPage } from './pages/admin/AnalyticsPage';

export default function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <CartProvider>
          <Routes>
            <Route path="/" element={<><Navbar /><LandingPage /></>} />
            <Route path="/menu" element={<><Navbar /><MenuPage /></>} />
            <Route path="/cart" element={<><Navbar /><CartPage /></>} />
            <Route path="/reservations" element={<><Navbar /><ReservationPage /></>} />
            <Route path="/login" element={<LoginPage />} />

            <Route path="/admin" element={<AdminLayout><DashboardPage /></AdminLayout>} />
            <Route path="/admin/orders" element={<AdminLayout><OrdersPage /></AdminLayout>} />
            <Route path="/admin/reservations" element={<AdminLayout><div className="text-center py-20 text-neutral-400">Reservations Management - Coming Soon</div></AdminLayout>} />
            <Route path="/admin/menu" element={<AdminLayout><div className="text-center py-20 text-neutral-400">Menu Management - Coming Soon</div></AdminLayout>} />
            <Route path="/admin/categories" element={<AdminLayout><div className="text-center py-20 text-neutral-400">Categories Management - Coming Soon</div></AdminLayout>} />
            <Route path="/admin/customers" element={<AdminLayout><div className="text-center py-20 text-neutral-400">Customers Management - Coming Soon</div></AdminLayout>} />
            <Route path="/admin/drivers" element={<AdminLayout><div className="text-center py-20 text-neutral-400">Drivers Management - Coming Soon</div></AdminLayout>} />
            <Route path="/admin/employees" element={<AdminLayout><div className="text-center py-20 text-neutral-400">Employees Management - Coming Soon</div></AdminLayout>} />
            <Route path="/admin/inventory" element={<AdminLayout><div className="text-center py-20 text-neutral-400">Inventory Management - Coming Soon</div></AdminLayout>} />
            <Route path="/admin/analytics" element={<AdminLayout><AnalyticsPage /></AdminLayout>} />
            <Route path="/admin/payments" element={<AdminLayout><div className="text-center py-20 text-neutral-400">Payments - Coming Soon</div></AdminLayout>} />
            <Route path="/admin/settings" element={<AdminLayout><div className="text-center py-20 text-neutral-400">Settings - Coming Soon</div></AdminLayout>} />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <Toaster theme="dark" position="top-right" />
        </CartProvider>
      </LanguageProvider>
    </BrowserRouter>
  );
}