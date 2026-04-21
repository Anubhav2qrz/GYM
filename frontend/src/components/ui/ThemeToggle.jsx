import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { motion, AnimatePresence } from 'framer-motion';
const ThemeToggle = ({ size = 'md' }) => {
  const { isDark, toggleTheme } = useTheme();
  const sizeClass = size === 'sm' ? 'w-8 h-8' : 'w-10 h-10';
  const iconSize = size === 'sm' ? 'w-4 h-4' : 'w-5 h-5';
  return (
    <button
      onClick={toggleTheme}
      className={`relative ${sizeClass} rounded-xl flex items-center justify-center
        bg-dark-600 border border-dark-400 hover:border-lime-400/50 hover:bg-dark-500
        transition-all duration-200 overflow-hidden`}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      <AnimatePresence mode="wait" initial={false}>
        {isDark ? (
          <motion.div
            key="moon"
            initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.2 }}
          >
            <Moon className={`${iconSize} text-lime-400`} />
          </motion.div>
        ) : (
          <motion.div
            key="sun"
            initial={{ rotate: 90, opacity: 0, scale: 0.5 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: -90, opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.2 }}
          >
            <Sun className={`${iconSize} text-amber-400`} />
          </motion.div>
        )}
      </AnimatePresence>
    </button>
  );
};
export default ThemeToggle;
