import { motion } from 'framer-motion';
const EmptyState = ({
  icon: Icon,
  title = 'Nothing here yet',
  description = '',
  actionLabel,
  onAction,
  className = '',
}) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className={`flex flex-col items-center justify-center py-16 px-8 text-center ${className}`}
  >
    {Icon && (
      <div className="w-20 h-20 rounded-full bg-lime-400/10 border border-lime-400/20 flex items-center justify-center mb-5">
        <Icon className="w-9 h-9 text-lime-400" strokeWidth={1.5} />
      </div>
    )}
    <h3 className="font-heading font-700 text-xl text-white mb-2">{title}</h3>
    {description && <p className="text-gray-500 text-sm max-w-xs mb-6 leading-relaxed">{description}</p>}
    {actionLabel && onAction && (
      <button onClick={onAction} className="btn-primary">
        {actionLabel}
      </button>
    )}
  </motion.div>
);
export default EmptyState;
