import { useState } from 'react';
import { Outlet, Link, NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Dumbbell, LayoutDashboard, Users, UserCheck, Package, CalendarCheck,
  CreditCard, Image, Bell, Settings, LogOut, Menu, X, Search,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import ThemeToggle from '../components/ui/ThemeToggle';
const adminNavItems = [
  { to: '/admin', icon: LayoutDashboard, label: 'Dashboard', end: true },
  { to: '/admin/members', icon: Users, label: 'Members' },
  { to: '/admin/trainers', icon: UserCheck, label: 'Trainers' },
  { to: '/admin/plans', icon: Package, label: 'Plans' },
  { to: '/admin/attendance', icon: CalendarCheck, label: 'Attendance' },
  { to: '/admin/payments', icon: CreditCard, label: 'Payments' },
  { to: '/admin/gallery', icon: Image, label: 'Gallery' },
  { to: '/admin/notices', icon: Bell, label: 'Notices' },
  { to: '/admin/settings', icon: Settings, label: 'Settings' },
];
const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const handleLogout = () => { logout(); navigate('/'); };
  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      <Link to="/" className="flex items-center gap-2.5 px-5 py-5 border-b border-dark-600">
        <div className="w-8 h-8 rounded-xl bg-lime-gradient flex items-center justify-center shadow-lime">
          <Dumbbell className="w-4 h-4 text-dark-900" strokeWidth={2.5} />
        </div>
        <div>
          <span className="font-heading font-900 text-base text-white block leading-none">GYM<span className="text-lime-400">PRO</span></span>
          <span className="text-[10px] uppercase tracking-widest text-gray-500 font-semibold">Admin Panel</span>
        </div>
      </Link>
      <nav className="flex-1 p-4 space-y-0.5 overflow-y-auto scrollbar-hide">
        {adminNavItems.map(({ to, icon: Icon, label, end }) => (
          <NavLink key={to} to={to} end={end}
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          >
            <Icon className="w-4 h-4 flex-shrink-0" />
            {label}
          </NavLink>
        ))}
      </nav>
      <div className="p-4 border-t border-dark-600">
        <div className="flex items-center gap-3 px-3 py-2.5 mb-3 rounded-xl bg-dark-700">
          <div className="w-8 h-8 rounded-lg bg-lime-gradient flex items-center justify-center flex-shrink-0">
            <span className="text-xs font-bold text-dark-900">{user?.name?.[0]?.toUpperCase()}</span>
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold text-white truncate">{user?.name}</p>
            <p className="text-[10px] text-lime-400 uppercase font-semibold">Admin</p>
          </div>
        </div>
        <button onClick={handleLogout} className="sidebar-link w-full text-left text-red-400 hover:bg-red-500/10 hover:text-red-300">
          <LogOut className="w-4 h-4" /> Logout
        </button>
      </div>
    </div>
  );
  return (
    <div className="flex h-screen bg-dark-900 overflow-hidden">
      <aside className="hidden lg:flex flex-col w-64 bg-dark-800 border-r border-dark-600 flex-shrink-0">
        <SidebarContent />
      </aside>
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: -280 }} animate={{ x: 0 }} exit={{ x: -280 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed left-0 top-0 bottom-0 z-50 w-64 bg-dark-800 border-r border-dark-600 flex flex-col lg:hidden"
            >
              <button onClick={() => setSidebarOpen(false)} className="absolute top-4 right-4 btn-icon">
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
          <div className="relative hidden sm:block flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
            <input
              type="text"
              placeholder="Search members..."
              className="input pl-9 py-2 text-sm w-full"
              onKeyDown={(e) => e.key === 'Enter' && navigate(`/admin/members?search=${e.target.value}`)}
            />
          </div>
          <div className="flex-1" />
          <ThemeToggle size="sm" />
          <Link to="/admin/notices" className="btn-icon relative">
            <Bell className="w-4 h-4" />
          </Link>
          <div className="w-8 h-8 rounded-xl bg-lime-gradient flex items-center justify-center">
            <span className="text-xs font-bold text-dark-900">{user?.name?.[0]?.toUpperCase()}</span>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto p-4 sm:p-6">
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
            <Outlet />
          </motion.div>
        </main>
      </div>
    </div>
  );
};
export default AdminLayout;
