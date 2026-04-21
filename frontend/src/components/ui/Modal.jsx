import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
const Modal = ({ isOpen, onClose, title, children, size = 'md', showClose = true }) => {
  const overlayRef = useRef(null);
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      const handleEsc = (e) => e.key === 'Escape' && onClose();
      window.addEventListener('keydown', handleEsc);
      return () => { window.removeEventListener('keydown', handleEsc); document.body.style.overflow = ''; };
    }
    document.body.style.overflow = '';
  }, [isOpen, onClose]);
  const handleOverlayClick = (e) => {
    if (e.target === overlayRef.current) onClose();
  };
  const sizeClasses = { sm: 'max-w-md', md: 'max-w-lg', lg: 'max-w-2xl', xl: 'max-w-4xl', full: 'max-w-7xl' };
  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={overlayRef}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={handleOverlayClick}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
            className={`
              relative w-full ${sizeClasses[size]}
              bg-dark-800 border border-dark-500 rounded-2xl shadow-2xl
              max-h-[90vh] flex flex-col
            `}
          >
            {(title || showClose) && (
              <div className="flex items-center justify-between px-6 py-4 border-b border-dark-500 flex-shrink-0">
                {title && <h3 className="font-heading font-700 text-lg text-white">{title}</h3>}
                {showClose && (
                  <button
                    onClick={onClose}
                    className="ml-auto btn-icon"
                    aria-label="Close modal"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            )}
            <div className="flex-1 overflow-y-auto p-6 scrollbar-hide">
              {children}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};
export const ConfirmModal = ({ isOpen, onClose, onConfirm, title, message, loading }) => (
  <Modal isOpen={isOpen} onClose={onClose} title={title} size="sm">
    <p className="text-gray-400 mb-6">{message}</p>
    <div className="flex gap-3 justify-end">
      <button onClick={onClose} className="btn-ghost border border-dark-400">Cancel</button>
      <button onClick={onConfirm} disabled={loading} className="btn-danger px-5 py-2.5 text-sm font-semibold">
        {loading ? 'Deleting...' : 'Delete'}
      </button>
    </div>
  </Modal>
);
export default Modal;
