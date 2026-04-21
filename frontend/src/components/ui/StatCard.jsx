import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
const StatCard = ({ icon: Icon, label, value, sub, accent = 'lime', trend, onClick }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const numValue = parseFloat(String(value).replace(/[^0-9.]/g, '')) || 0;
  const prefix = String(value).match(/^[₹$€£]+/)?.[0] || '';
  const suffix = String(value).match(/[+%kKmM]+$/)?.[0] || '';
  useEffect(() => {
    if (!inView || numValue === 0) { setCount(numValue); return; }
    let start = 0;
    const duration = 1200;
    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * numValue));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, numValue]);
  const accentColors = {
    lime: 'text-lime-400 bg-lime-400/10 border-lime-400/20',
    coral: 'text-coral-400 bg-coral-500/10 border-coral-500/20',
    blue: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
    purple: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
  };
  return (
    <motion.div
      ref={ref}
      whileHover={{ y: -4, scale: 1.02 }}
      transition={{ duration: 0.2 }}
      onClick={onClick}
      className={`card-stat ${onClick ? 'cursor-pointer' : ''}`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`w-11 h-11 rounded-xl border flex items-center justify-center ${accentColors[accent]}`}>
          {Icon && <Icon className="w-5 h-5" strokeWidth={2} />}
        </div>
        {trend !== undefined && (
          <span className={`text-xs font-semibold px-2 py-1 rounded-lg ${trend >= 0 ? 'text-lime-400 bg-lime-400/10' : 'text-red-400 bg-red-400/10'}`}>
            {trend >= 0 ? '↑' : '↓'} {Math.abs(trend)}%
          </span>
        )}
      </div>
      <div className="font-heading font-900 text-3xl text-white mb-1">
        {prefix}{count.toLocaleString()}{suffix}
      </div>
      <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">{label}</p>
      {sub && <p className="text-xs text-gray-600 mt-1">{sub}</p>}
    </motion.div>
  );
};
export default StatCard;
