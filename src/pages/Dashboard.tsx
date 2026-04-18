import { motion } from 'motion/react';
import { Shield, Lock } from 'lucide-react';
import { useApp } from '../context/AppContext';
import ConnectWallet from '../components/ConnectWallet';
import JobCard from '../components/JobCard';
import StepProgress from '../components/StepProgress';
import ActionPanel from '../components/ActionPanel';

export default function Dashboard() {
  const { walletConnected, job } = useApp();

  // If wallet not connected, show connect prompt
  if (!walletConnected) {
    return (
      <div className="relative min-h-[calc(100vh-64px)]">
        <ConnectWallet />
      </div>
    );
  }

  return (
    <div className="relative min-h-[calc(100vh-64px)]">
      {/* Background */}
      <div className="absolute top-20 -right-40 w-[500px] h-[500px] bg-primary/4 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-3xl mx-auto px-6 py-12 md:py-16 relative z-10">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-2">Your Escrow</h1>
          <p className="text-on-surface-variant text-sm">
            Create a job, fund the contract, and release payment when work is done.
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="space-y-6">
          {/* Job Card */}
          {job.status !== 'idle' && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
            >
              <JobCard job={job} />
            </motion.div>
          )}

          {/* Step Progress */}
          {job.status !== 'idle' && job.status !== 'refunded' && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <StepProgress status={job.status} />
            </motion.div>
          )}

          {/* Action Panel */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            <ActionPanel />
          </motion.div>

          {/* Status Info Box */}
          {job.status !== 'idle' && job.status !== 'released' && job.status !== 'refunded' && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-surface-low/50 border border-outline-variant/10 rounded-2xl p-5"
            >
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-lg bg-primary/5 border border-primary/10 flex items-center justify-center shrink-0">
                  <Lock className="w-4 h-4 text-primary/60" />
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-on-surface font-medium">Funds are locked in the smart contract</p>
                  <p className="text-xs text-on-surface-variant/60">No middleman. Trust the code. Your payment is secured by blockchain.</p>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
