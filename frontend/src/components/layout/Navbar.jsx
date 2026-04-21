import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Dumbbell, User, LogOut, LayoutDashboard, ChevronDown } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import ThemeToggle from '../ui/ThemeToggle';
const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/programs', label: 'Programs' },
  { to: '/membership', label: 'Membership' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
];
const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);
  const handleLogout = () => { setUserMenuOpen(false); logout(); navigate('/'); };
  return (
    <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
      scrolled ? 'bg-dark-900/95 backdrop-blur-md shadow-2xl border-b border-dark-600' : 'bg-transparent'
    }`}>
      <div className="page-container">
        <nav className="flex items-center justify-between h-16 sm:h-20">
          <Link to="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="w-9 h-9 rounded-xl bg-lime-gradient flex items-center justify-center shadow-lime">
              <Dumbbell className="w-5 h-5 text-dark-900" strokeWidth={2.5} />
            </div>
            <span className="font-heading font-900 text-xl text-white tracking-tight">
              GYM<span className="text-lime-400">PRO</span>
            </span>
          </Link>
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map(({ to, label }) => (
              <NavLink key={to} to={to} end={to === '/'}
                className={({ isActive }) => `
                  px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200
                  ${isActive ? 'text-lime-400 bg-lime-400/10' : 'text-gray-400 hover:text-white hover:bg-dark-600'}
                `}
              >
                {label}
              </NavLink>
            ))}
          </div>
          <div className="hidden lg:flex items-center gap-3">
            <ThemeToggle size="sm" />
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl border border-dark-400 hover:border-lime-400/50 transition-all"
                >
                  <div className="w-7 h-7 rounded-lg bg-lime-gradient flex items-center justify-center">
                    <span className="text-xs font-bold text-dark-900">{user.name?.[0]?.toUpperCase()}</span>
                  </div>
                  <span className="text-sm text-white font-medium max-w-[100px] truncate">{user.name}</span>
                  <ChevronDown className={`w-3.5 h-3.5 text-gray-500 transition-transform ${userMenuOpen ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {userMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 top-full mt-2 w-48 bg-dark-700 border border-dark-500 rounded-xl shadow-2xl overflow-hidden"
                    >
                      <Link to={isAdmin ? '/admin' : '/dashboard'} onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-3 text-sm text-gray-300 hover:bg-dark-600 hover:text-white transition-colors">
                        <LayoutDashboard className="w-4 h-4" /> Dashboard
                      </Link>
                      <Link to="/dashboard/profile" onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-3 text-sm text-gray-300 hover:bg-dark-600 hover:text-white transition-colors">
                        <User className="w-4 h-4" /> Profile
                      </Link>
                      <div className="divider" />
                      <button onClick={handleLogout}
                        className="w-full flex items-center gap-2.5 px-4 py-3 text-sm text-red-400 hover:bg-red-500/10 transition-colors">
                        <LogOut className="w-4 h-4" /> Logout
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login" className="btn-ghost border border-dark-400 text-sm px-4 py-2">Login</Link>
                <Link to="/register" className="btn-primary text-sm px-4 py-2">Join Now</Link>
              </div>
            )}
          </div>
          <div className="lg:hidden flex items-center gap-2">
            <ThemeToggle size="sm" />
            <button onClick={() => setOpen(!open)} className="btn-icon">
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden bg-dark-800/98 backdrop-blur-md border-t border-dark-600 overflow-hidden"
          >
            <div className="page-container py-4 space-y-1">
              {navLinks.map(({ to, label }) => (
                <NavLink key={to} to={to} end={to === '/'} onClick={() => setOpen(false)}
                  className={({ isActive }) => `block px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    isActive ? 'text-lime-400 bg-lime-400/10' : 'text-gray-400 hover:text-white hover:bg-dark-600'
                  }`}
                >
                  {label}
                </NavLink>
              ))}
              <div className="divider pt-2" />
              {user ? (
                <div className="space-y-1 pt-2">
                  <Link to={isAdmin ? '/admin' : '/dashboard'} onClick={() => setOpen(false)}
                    className="flex items-center gap-2 px-4 py-3 rounded-xl text-sm text-gray-300 hover:bg-dark-600">
                    <LayoutDashboard className="w-4 h-4" /> Dashboard
                  </Link>
                  <button onClick={() => { handleLogout(); setOpen(false); }}
                    className="w-full flex items-center gap-2 px-4 py-3 rounded-xl text-sm text-red-400 hover:bg-red-500/10">
                    <LogOut className="w-4 h-4" /> Logout
                  </button>
                </div>
              ) : (
                <div className="flex gap-2 pt-2">
                  <Link to="/login" onClick={() => setOpen(false)} className="btn-ghost border border-dark-400 flex-1 text-center py-2.5">Login</Link>
                  <Link to="/register" onClick={() => setOpen(false)} className="btn-primary flex-1 text-center py-2.5">Join Now</Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
export default Navbar;
