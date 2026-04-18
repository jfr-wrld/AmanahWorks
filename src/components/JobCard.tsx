import { Briefcase, Coins, User, Code } from 'lucide-react';
import type { JobData } from '../context/AppContext';

const statusConfig: Record<string, { label: string; color: string; bg: string; border: string }> = {
  idle:             { label: 'No Job',           color: 'text-on-surface-variant/60', bg: 'bg-surface-high/50',    border: 'border-outline-variant/20' },
  open:             { label: 'Open',             color: 'text-on-surface-variant',    bg: 'bg-surface-high/50',    border: 'border-outline-variant/30' },
  funded:           { label: 'Funded',           color: 'text-warning',               bg: 'bg-warning/10',         border: 'border-warning/20' },
  proof_submitted:  { label: 'Proof Submitted',  color: 'text-primary',               bg: 'bg-primary/10',         border: 'border-primary/20' },
  revision:         { label: 'Revision',         color: 'text-warning',               bg: 'bg-warning/10',         border: 'border-warning/20' },
  released:         { label: 'Released',         color: 'text-success',               bg: 'bg-success/10',         border: 'border-success/20' },
  refunded:         { label: 'Refunded',         color: 'text-error',                 bg: 'bg-error/10',           border: 'border-error/20' },
};

export default function JobCard({ job }: { job: JobData }) {
  const config = statusConfig[job.status] || statusConfig.idle;

  return (
    <div className="bg-surface-low border border-outline-variant/15 rounded-2xl p-6 md:p-8 card-hover relative overflow-hidden">
      {/* Subtle glow */}
      {job.status === 'funded' && (
        <div className="absolute top-0 right-0 w-40 h-40 bg-warning/5 rounded-full blur-[60px] pointer-events-none" />
      )}
      {job.status === 'released' && (
        <div className="absolute top-0 right-0 w-40 h-40 bg-success/5 rounded-full blur-[60px] pointer-events-none" />
      )}
      {job.status === 'proof_submitted' && (
        <div className="absolute top-0 right-0 w-40 h-40 bg-primary/5 rounded-full blur-[60px] pointer-events-none" />
      )}

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-surface-container border border-outline-variant/20 flex items-center justify-center">
              <Briefcase className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="font-bold text-lg">{job.title || 'No Job Created'}</h3>
              <p className="text-xs text-on-surface-variant">Smart Contract Escrow</p>
            </div>
          </div>
          
          {/* Status Badge */}
          <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest border ${config.color} ${config.bg} ${config.border}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${
              job.status === 'funded' ? 'bg-warning animate-pulse' :
              job.status === 'proof_submitted' ? 'bg-primary animate-pulse' :
              job.status === 'released' ? 'bg-success' :
              job.status === 'refunded' ? 'bg-error' :
              'bg-on-surface-variant/40'
            }`} />
            {config.label}
          </span>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-surface-container/50 rounded-xl p-4 border border-outline-variant/10">
            <div className="flex items-center gap-2 mb-2">
              <Coins className="w-3.5 h-3.5 text-on-surface-variant/60" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant/60">Budget</span>
            </div>
            <p className="text-xl font-black text-primary glow-text">
              {job.budget ? `${job.budget} ETH` : '—'}
            </p>
          </div>
          <div className="bg-surface-container/50 rounded-xl p-4 border border-outline-variant/10">
            <div className="flex items-center gap-2 mb-2">
              <User className="w-3.5 h-3.5 text-on-surface-variant/60" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant/60">Client</span>
            </div>
            <p className="text-sm font-mono text-on-surface-variant">
              {job.clientAddress || '—'}
            </p>
          </div>
          <div className="bg-surface-container/50 rounded-xl p-4 border border-outline-variant/10">
            <div className="flex items-center gap-2 mb-2">
              <Code className="w-3.5 h-3.5 text-on-surface-variant/60" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant/60">Freelancer</span>
            </div>
            <p className="text-sm font-mono text-on-surface-variant">
              {job.freelancerAddress || '—'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
