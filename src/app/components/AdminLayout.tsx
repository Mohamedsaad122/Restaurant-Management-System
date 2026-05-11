import { ReactNode, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  ShoppingBag,
  Calendar,
  UtensilsCrossed,
  Users,
  Truck,
  UserCog,
  Package,
  BarChart3,
  CreditCard,
  Settings,
  Menu,
  X,
  Flame,
  LogOut,
  Layers,
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { LanguageSwitcher } from './LanguageSwitcher';
import { motion, AnimatePresence } from 'motion/react';

interface AdminLayoutProps {
  children: ReactNode;
}

export function AdminLayout({ children }: AdminLayoutProps) {
  const { t, isRTL } = useLanguage();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const menuItems = [
    { icon: LayoutDashboard, label: t('admin.dashboard'), path: '/admin' },
    { icon: ShoppingBag, label: t('admin.orders'), path: '/admin/orders' },
    { icon: Calendar, label: t('admin.reservations'), path: '/admin/reservations' },
    { icon: UtensilsCrossed, label: t('admin.menu'), path: '/admin/menu' },
    { icon: Layers, label: t('admin.categories'), path: '/admin/categories' },
    { icon: Users, label: t('admin.customers'), path: '/admin/customers' },
    { icon: Truck, label: t('admin.drivers'), path: '/admin/drivers' },
    { icon: UserCog, label: t('admin.employees'), path: '/admin/employees' },
    { icon: Package, label: t('admin.inventory'), path: '/admin/inventory' },
    { icon: BarChart3, label: t('admin.analytics'), path: '/admin/analytics' },
    { icon: CreditCard, label: t('admin.payments'), path: '/admin/payments' },
    { icon: Settings, label: t('admin.settings'), path: '/admin/settings' },
  ];

  return (
    <div className="flex h-screen bg-black text-white overflow-hidden" dir={isRTL ? 'rtl' : 'ltr'}>
      <aside
        className={`${
          isRTL ? 'border-l' : 'border-r'
        } border-neutral-800 bg-neutral-950/50 backdrop-blur-xl w-64 flex-shrink-0 hidden lg:flex flex-col`}
      >
        <div className="p-6 border-b border-neutral-800">
          <Link to="/admin" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-600 to-red-600 rounded-lg flex items-center justify-center">
              <Flame className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="font-bold text-lg">BBQ & Grill</div>
              <div className="text-xs text-neutral-400">Admin Panel</div>
            </div>
          </Link>
        </div>

        <nav className="flex-1 overflow-y-auto p-4">
          <div className="space-y-1">
            {menuItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-lg shadow-orange-500/20'
                      : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
                  }`}
                >
                  <item.icon className="w-5 h-5 " />
                  <span className="font-medium">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </nav>

        <div className="p-4 border-t border-neutral-800">
          <button className="flex items-center gap-3 px-4 py-3 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-900 transition-all w-full">
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 border-b border-neutral-800 bg-neutral-950/50 backdrop-blur-xl flex items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 hover:bg-neutral-800 rounded-lg transition-colors"
            >
              <Menu className="w-6 h-6 text-white" />
            </button>
            <h1 className="text-xl font-semibold">
              {menuItems.find(item => item.path === location.pathname)?.label || 'Admin'}
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <LanguageSwitcher />
            <div className="flex items-center gap-3 px-4 py-2 bg-neutral-900 rounded-lg">
              <div className="w-8 h-8 bg-gradient-to-br from-orange-600 to-red-600 rounded-full flex items-center justify-center">
                <span className="text-sm font-bold">A</span>
              </div>
              <div className="hidden md:block">
                <div className="text-sm font-medium">Admin User</div>
                <div className="text-xs text-neutral-400">admin@bbqgrill.com</div>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>

      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
            />

            <motion.aside
              initial={{ x: isRTL ? 256 : -256 }}
              animate={{ x: 0 }}
              exit={{ x: isRTL ? 256 : -256 }}
              transition={{ type: 'spring', damping: 25 }}
              className={`fixed ${
                isRTL ? 'right-0' : 'left-0'
              } top-0 bottom-0 w-64 bg-neutral-950 border-${
                isRTL ? 'l' : 'r'
              } border-neutral-800 z-50 flex flex-col lg:hidden`}
            >
              <div className="p-6 border-b border-neutral-800 flex items-center justify-between">
                <Link to="/admin" className="flex items-center gap-3" onClick={() => setSidebarOpen(false)}>
                  <div className="w-10 h-10 bg-gradient-to-br from-orange-600 to-red-600 rounded-lg flex items-center justify-center">
                    <Flame className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="font-bold text-lg">BBQ & Grill</div>
                    <div className="text-xs text-neutral-400">Admin Panel</div>
                  </div>
                </Link>
                <button
                  onClick={() => setSidebarOpen(false)}
                  className="p-2 hover:bg-neutral-800 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="flex-1 overflow-y-auto p-4">
                <div className="space-y-1">
                  {menuItems.map((item) => {
                    const isActive = location.pathname === item.path;
                    return (
                      <Link
                        key={item.path}
                        to={item.path}
                        onClick={() => setSidebarOpen(false)}
                        className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                          isActive
                            ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white'
                            : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
                        }`}
                      >
                        <item.icon className="w-5 h-5" />
                        <span className="font-medium">{item.label}</span>
                      </Link>
                    );
                  })}
                </div>
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
