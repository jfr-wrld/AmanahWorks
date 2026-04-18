import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle, XCircle, Loader2, X } from 'lucide-react';

export default function TransactionModal() {
  const { modal, closeModal } = useApp();

  if (modal.type === 'none') return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      >
        {/* Backdrop */}
        <div 
          className="absolute inset-0 bg-surface-lowest/80 backdrop-blur-md"
          onClick={modal.type !== 'loading' ? closeModal : undefined}
        />
        
        {/* Modal */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative bg-surface-low border border-outline-variant/20 rounded-2xl p-10 max-w-sm w-full text-center shadow-2xl"
        >
          {/* Close button for non-loading states */}
          {modal.type !== 'loading' && (
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-surface-high text-on-surface-variant transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}

          {/* Loading State */}
          {modal.type === 'loading' && (
            <div className="space-y-6">
              <div className="relative w-20 h-20 mx-auto">
                <div className="absolute inset-0 rounded-full border-2 border-primary/20" />
                <Loader2 className="w-20 h-20 text-primary spin-slow" />
                <div className="absolute inset-3 rounded-full bg-surface-low flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-primary pulse-glow" />
                </div>
              </div>
              <div>
                <p className="text-lg font-bold text-on-surface mb-1">{modal.message}</p>
                <p className="text-sm text-on-surface-variant">Please wait, do not close this window</p>
              </div>
            </div>
          )}

          {/* Success State */}
          {modal.type === 'success' && (
            <div className="space-y-6">
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', damping: 15, stiffness: 200, delay: 0.1 }}
                className="w-20 h-20 mx-auto rounded-full bg-success/10 flex items-center justify-center border border-success/20"
              >
                <CheckCircle className="w-10 h-10 text-success" />
              </motion.div>
              <div>
                <p className="text-lg font-bold text-on-surface mb-1">Transaction Successful</p>
                <p className="text-sm text-on-surface-variant">{modal.message}</p>
              </div>
              <button
                onClick={closeModal}
                className="w-full py-3 rounded-xl bg-success/10 text-success font-semibold text-sm hover:bg-success/20 transition-colors border border-success/20"
              >
                Continue
              </button>
            </div>
          )}

          {/* Error State */}
          {modal.type === 'error' && (
            <div className="space-y-6">
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', damping: 15, stiffness: 200, delay: 0.1 }}
                className="w-20 h-20 mx-auto rounded-full bg-error/10 flex items-center justify-center border border-error/20"
              >
                <XCircle className="w-10 h-10 text-error" />
              </motion.div>
              <div>
                <p className="text-lg font-bold text-on-surface mb-1">Transaction Failed</p>
                <p className="text-sm text-on-surface-variant">{modal.message}</p>
              </div>
              <button
                onClick={closeModal}
                className="w-full py-3 rounded-xl bg-error/10 text-error font-semibold text-sm hover:bg-error/20 transition-colors border border-error/20"
              >
                Try Again
              </button>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
