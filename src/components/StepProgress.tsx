import { motion } from 'motion/react';
import { Lock, Hammer, Paperclip, Clock, CheckCircle } from 'lucide-react';
import type { JobStatus } from '../context/AppContext';

const steps = [
  { key: 'fund', icon: Lock, label: 'Fund' },
  { key: 'work', icon: Hammer, label: 'Work' },
  { key: 'proof', icon: Paperclip, label: 'Proof' },
  { key: 'approve', icon: Clock, label: 'Approve' },
  { key: 'release', icon: CheckCircle, label: 'Release' },
];

function getActiveStep(status: JobStatus): number {
  switch (status) {
    case 'idle': return -1;
    case 'open': return 0;
    case 'funded': return 1;
    case 'revision': return 1;
    case 'proof_submitted': return 3;
    case 'released': return 4;
    case 'refunded': return -1;
    default: return -1;
  }
}

export default function StepProgress({ status }: { status: JobStatus }) {
  const activeStep = getActiveStep(status);

  return (
    <div className="bg-surface-low border border-outline-variant/15 rounded-2xl p-6 md:p-8 card-hover">
      <div className="flex items-center justify-between relative">
        {/* Connector line */}
        <div className="absolute top-5 left-8 right-8 h-px bg-outline-variant/20 z-0" />
        
        {/* Active connector */}
        {activeStep >= 0 && (
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${(activeStep / (steps.length - 1)) * 100}%` }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
            className="absolute top-5 left-8 h-px bg-gradient-to-r from-primary to-primary-container z-[1]"
          />
        )}

        {steps.map((step, idx) => {
          const Icon = step.icon;
          const isCompleted = idx < activeStep;
          const isActive = idx === activeStep;
          const isPending = idx > activeStep;

          return (
            <div key={step.key} className="flex flex-col items-center gap-3 relative z-10">
              <motion.div
                initial={false}
                animate={{
                  scale: isActive ? 1.1 : 1,
                  borderColor: isActive ? 'rgba(129, 140, 248, 0.6)' : isCompleted ? 'rgba(129, 140, 248, 0.3)' : 'rgba(51, 65, 85, 0.3)',
                }}
                className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-500 ${
                  isActive 
                    ? 'bg-primary/15 border-primary shadow-[0_0_15px_rgba(129,140,248,0.3)]' 
                    : isCompleted 
                      ? 'bg-primary/10 border-primary/30' 
                      : 'bg-surface-container border-outline-variant/30'
                }`}
              >
                <Icon className={`w-4 h-4 transition-colors duration-300 ${
                  isActive ? 'text-primary' : isCompleted ? 'text-primary/60' : 'text-on-surface-variant/40'
                }`} />
              </motion.div>
              <span className={`text-[10px] font-bold uppercase tracking-widest transition-colors ${
                isActive ? 'text-primary' : isCompleted ? 'text-primary/60' : 'text-on-surface-variant/40'
              }`}>
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
