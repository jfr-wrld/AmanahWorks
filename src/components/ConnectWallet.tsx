import { motion } from 'motion/react';
import { Wallet, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function ConnectWallet() {
  const { walletConnected, connectWallet } = useApp();

  if (walletConnected) return null;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center justify-center min-h-[60vh] px-6"
    >
      <div className="w-full max-w-md">
        <div className="bg-surface-low border border-outline-variant/15 rounded-2xl p-10 text-center relative overflow-hidden card-hover">
          {/* Background glow */}
          <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-60 h-60 bg-primary/5 rounded-full blur-[80px] pointer-events-none" />
          
          <div className="relative z-10 space-y-8">
            {/* Icon */}
            <div className="w-20 h-20 mx-auto rounded-2xl bg-surface-container border border-outline-variant/20 flex items-center justify-center pulse-glow">
              <Wallet className="w-10 h-10 text-primary" />
            </div>

            {/* Text */}
            <div className="space-y-3">
              <h2 className="text-2xl font-bold">Connect Wallet</h2>
              <p className="text-on-surface-variant text-sm leading-relaxed">
                Your wallet is your identity. Connect to start creating secure escrow agreements.
              </p>
            </div>

            {/* Button */}
            <button
              onClick={connectWallet}
              className="w-full py-4 rounded-xl btn-primary-gradient text-on-primary font-bold text-sm btn-glow transition-all hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2"
            >
              <Wallet className="w-5 h-5" />
              Connect Wallet
            </button>

            {/* Helper */}
            <div className="flex items-center justify-center gap-2 text-on-surface-variant/60">
              <ShieldCheck className="w-4 h-4" />
              <p className="text-xs">No password needed · Secured by blockchain</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
