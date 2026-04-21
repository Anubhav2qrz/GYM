import { useState } from 'react';
import { Outlet, Link, NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Dumbbell, LayoutDashboard, Activity, TrendingUp, CalendarCheck,
  CreditCard, User, Settings, LogOut, Menu, X, Bell,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import ThemeToggle from '../components/ui/ThemeToggle';
const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard', end: true },
  { to: '/dashboard/workouts', icon: Activity, label: 'Workouts' },
  { to: '/dashboard/progress', icon: TrendingUp, label: 'Progress' },
  { to: '/dashboard/attendance', icon: CalendarCheck, label: 'Attendance' },
  { to: '/dashboard/payments', icon: CreditCard, label: 'Payments' },
  { to: '/dashboard/profile', icon: User, label: 'Profile' },
  { to: '/dashboard/settings', icon: Settings, label: 'Settings' },
];
const DashboardLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const handleLogout = () => { logout(); navigate('/'); };
  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      <Link to="/" className="flex items-center gap-2.5 px-4 py-5 border-b border-dark-600">
        <div className="w-8 h-8 rounded-xl bg-lime-gradient flex items-center justify-center">
          <Dumbbell className="w-4 h-4 text-dark-900" strokeWidth={2.5} />
        </div>
        <span className="font-heading font-900 text-lg text-white">GYM<span className="text-lime-400">PRO</span></span>
      </Link>
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {navItems.map(({ to, icon: Icon, label, end }) => (
          <NavLink key={to} to={to} end={end}
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          >
            <Icon className="w-4 h-4 flex-shrink-0" />
            {label}
          </NavLink>
        ))}
      </nav>
      <div className="p-4 border-t border-dark-600 space-y-1">
        <Link to="/" className="sidebar-link">
          <Dumbbell className="w-4 h-4" /> Back to Site
        </Link>
        <button onClick={handleLogout} className="sidebar-link w-full text-left text-red-400 hover:bg-red-500/10 hover:text-red-300">
          <LogOut className="w-4 h-4" /> Logout
        </button>
      </div>
    </div>
  );
  return (
    <div className="flex h-screen bg-dark-900 overflow-hidden">
      <aside className="hidden lg:flex flex-col w-60 bg-dark-800 border-r border-dark-600 flex-shrink-0">
        <SidebarContent />
      </aside>
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: -280 }} animate={{ x: 0 }} exit={{ x: -280 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed left-0 top-0 bottom-0 z-50 w-64 bg-dark-800 border-r border-dark-600 lg:hidden"
            >
              <button onClick={() => setSidebarOpen(false)}
                className="absolute top-4 right-4 btn-icon">
                <X className="w-4 h-4" />
              </button>
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="flex items-center gap-4 px-4 sm:px-6 h-16 bg-dark-800 border-b border-dark-600 flex-shrink-0">
          <button onClick={() => setSidebarOpen(true)} className="btn-icon lg:hidden">
            <Menu className="w-5 h-5" />
          </button>
          <div className="flex-1" />
          <ThemeToggle size="sm" />
          <button className="btn-icon relative">
            <Bell className="w-4 h-4" />
          </button>
          <div className="flex items-center gap-2 pl-2 border-l border-dark-500">
            <div className="w-8 h-8 rounded-xl bg-lime-gradient flex items-center justify-center">
              <span className="text-xs font-bold text-dark-900">{user?.name?.[0]?.toUpperCase()}</span>
            </div>
            <div className="hidden sm:block">
              <p className="text-xs font-semibold text-white leading-none">{user?.name}</p>
              <p className="text-[10px] text-gray-500 mt-0.5 uppercase">{user?.role}</p>
            </div>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto p-4 sm:p-6">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
            <Outlet />
          </motion.div>
        </main>
      </div>
    </div>
  );
};
export default DashboardLayout;
