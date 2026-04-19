import { useState } from 'react';
import { motion } from 'motion/react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Lock, Hammer, Paperclip, Clock, CheckCircle2, ExternalLink, Shield,
  Coins, User, Code, ArrowLeft, Upload, RotateCcw, XCircle, FileCheck,
  Loader2, AlertTriangle, PartyPopper, Tag, Calendar, Users, Copy, Check,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { mockAvailableJobs, mockClientJobs, mockFreelancerJobs } from '../data/mockData';
import type { MockJob } from '../data/mockData';

// ── Status config ──
const statusConfig: Record<string, { label: string; color: string; bg: string; dot: string; border: string }> = {
  open:            { label: 'Open',            color: 'text-on-surface-variant', bg: 'bg-surface-high/60',  dot: 'bg-on-surface-variant/40',     border: 'border-outline-variant/15' },
  funded:          { label: 'Funded',          color: 'text-warning',           bg: 'bg-warning/10',       dot: 'bg-warning animate-pulse',     border: 'border-warning/20' },
  in_progress:     { label: 'In Progress',     color: 'text-primary',           bg: 'bg-primary/10',       dot: 'bg-primary animate-pulse',     border: 'border-primary/20' },
  proof_submitted: { label: 'Proof Submitted', color: 'text-primary',           bg: 'bg-primary/10',       dot: 'bg-primary animate-pulse',     border: 'border-primary/20' },
  released:        { label: 'Released',        color: 'text-success',           bg: 'bg-success/10',       dot: 'bg-success',                   border: 'border-success/20' },
  refunded:        { label: 'Refunded',        color: 'text-error',             bg: 'bg-error/10',         dot: 'bg-error',                     border: 'border-error/20' },
};

// ── Step progress mapping ──
const steps = [
  { key: 'fund', icon: Lock, label: 'Fund' },
  { key: 'work', icon: Hammer, label: 'Work' },
  { key: 'proof', icon: Paperclip, label: 'Proof' },
  { key: 'review', icon: Clock, label: 'Review' },
  { key: 'release', icon: CheckCircle2, label: 'Release' },
];

function getActiveStep(status: string): number {
  switch (status) {
    case 'open': return 0;
    case 'funded': return 1;
    case 'in_progress': return 1;
    case 'proof_submitted': return 3;
    case 'released': return 4;
    case 'refunded': return -1;
    default: return -1;
  }
}

// ── Find job from all mock data ──
function findJob(id: string): MockJob | undefined {
  const allJobs = [...mockAvailableJobs, ...mockClientJobs, ...mockFreelancerJobs];
  return allJobs.find(j => j.id === id);
}

// ── Timeline events generator ──
function getTimelineEvents(job: MockJob) {
  const events: { label: string; time: string; icon: typeof Lock; done: boolean }[] = [];
  const statuses = ['open', 'funded', 'in_progress', 'proof_submitted', 'released'];
  const currentIdx = statuses.indexOf(job.status);

  events.push({ label: 'Job Created', time: job.createdAt, icon: Tag, done: currentIdx >= 0 });
  events.push({ label: 'Funds Deposited', time: currentIdx >= 1 ? '1 hour later' : '—', icon: Lock, done: currentIdx >= 1 });
  events.push({ label: 'Work Started', time: currentIdx >= 2 ? '2 hours later' : '—', icon: Hammer, done: currentIdx >= 2 });
  events.push({ label: 'Proof Submitted', time: currentIdx >= 3 ? '1 day later' : '—', icon: Paperclip, done: currentIdx >= 3 });
  events.push({ label: 'Payment Released', time: currentIdx >= 4 ? '1 day later' : '—', icon: CheckCircle2, done: currentIdx >= 4 });

  return events;
}

export default function JobDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { currentRole } = useApp();

  const job = findJob(id || '');

  if (!job) {
    return (
      <div className="min-h-[calc(100vh-64px)] flex items-center justify-center">
        <div className="text-center space-y-4">
          <p className="text-on-surface-variant text-lg">Job not found</p>
          <button onClick={() => navigate('/')} className="text-primary font-bold text-sm hover:underline flex items-center gap-2 mx-auto">
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </button>
        </div>
      </div>
    );
  }

  const status = statusConfig[job.status] || statusConfig.open;
  const activeStep = getActiveStep(job.status);
  const timelineEvents = getTimelineEvents(job);

  return (
    <div className="relative min-h-[calc(100vh-64px)]">
      <div className="absolute top-20 -right-40 w-[500px] h-[500px] bg-primary/4 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-20 -left-40 w-[400px] h-[400px] bg-primary-container/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 py-10 relative z-10 space-y-8">
        {/* Back nav */}
        <motion.button
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm text-on-surface-variant hover:text-primary font-medium transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </motion.button>

        {/* ── HEADER ── */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-surface-low rounded-2xl border border-outline-variant/15 p-6 md:p-8 card-hover"
        >
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
            <div>
              <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight mb-2">{job.title}</h1>
              <p className="text-sm text-on-surface-variant">{job.description}</p>
            </div>
            <span className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest border ${status.color} ${status.bg} ${status.border} shrink-0`}>
              <span className={`w-2 h-2 rounded-full ${status.dot}`} />
              {status.label}
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <InfoBlock icon={Coins} label="Budget" value={`${job.budget} ETH`} highlight />
            <InfoBlock icon={Tag} label="Category" value={job.skills.join(', ')} />
            <InfoBlock icon={Calendar} label="Created" value={job.createdAt} />
            <InfoBlock icon={Users} label="Parties" value="2 wallets" />
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* ── LEFT COLUMN (2/3) ── */}
          <div className="lg:col-span-2 space-y-6">
            {/* Step Progress */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              className="bg-surface-low rounded-2xl border border-outline-variant/15 p-6 md:p-8 card-hover"
            >
              <h3 className="text-xs font-black uppercase tracking-widest text-on-surface-variant mb-6">Escrow Progress</h3>
              <div className="flex items-center justify-between relative">
                <div className="absolute top-5 left-8 right-8 h-px bg-outline-variant/20 z-0" />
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
                  return (
                    <div key={step.key} className="flex flex-col items-center gap-3 relative z-10">
                      <motion.div
                        animate={{
                          scale: isActive ? 1.1 : 1,
                          borderColor: isActive ? 'rgba(129,140,248,0.6)' : isCompleted ? 'rgba(129,140,248,0.3)' : 'rgba(51,65,85,0.3)',
                        }}
                        className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-500 ${
                          isActive ? 'bg-primary/15 border-primary shadow-[0_0_15px_rgba(129,140,248,0.3)]'
                          : isCompleted ? 'bg-primary/10 border-primary/30'
                          : 'bg-surface-container border-outline-variant/30'
                        }`}
                      >
                        <Icon className={`w-4 h-4 transition-colors ${isActive ? 'text-primary' : isCompleted ? 'text-primary/60' : 'text-on-surface-variant/40'}`} />
                      </motion.div>
                      <span className={`text-[10px] font-bold uppercase tracking-widest ${isActive ? 'text-primary' : isCompleted ? 'text-primary/60' : 'text-on-surface-variant/40'}`}>
                        {step.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </motion.div>

            {/* Escrow Info */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-surface-low rounded-2xl border border-outline-variant/15 p-6 md:p-8 card-hover"
            >
              <h3 className="text-xs font-black uppercase tracking-widest text-on-surface-variant mb-5">Escrow Information</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-surface-container/50 rounded-xl border border-outline-variant/10">
                  <span className="text-sm text-on-surface-variant font-medium">Locked Amount</span>
                  <span className="text-lg font-black text-primary glow-text">{job.status !== 'open' ? `${job.budget} ETH` : '—'}</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-surface-container/50 rounded-xl border border-outline-variant/10">
                  <span className="text-sm text-on-surface-variant font-medium">Contract Status</span>
                  <span className={`text-sm font-bold ${status.color}`}>{status.label}</span>
                </div>
                <div className="flex items-start gap-3 p-4 bg-primary/5 rounded-xl border border-primary/10">
                  <Shield className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                  <p className="text-xs text-on-surface-variant leading-relaxed">Funds will only be released after the client approves the submitted proof. The smart contract ensures both parties are protected.</p>
                </div>
              </div>
            </motion.div>

            {/* Job Info */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="bg-surface-low rounded-2xl border border-outline-variant/15 p-6 md:p-8 card-hover"
            >
              <h3 className="text-xs font-black uppercase tracking-widest text-on-surface-variant mb-5">Job Details</h3>
              <div className="space-y-4">
                <DetailRow label="Description" value={job.description} />
                <DetailRow label="Skills" value={job.skills.join(', ')} />
                <DetailRow label="Client" value={job.clientAddress} mono />
                <DetailRow label="Freelancer" value={job.freelancerAddress || 'Not assigned'} mono />
              </div>
            </motion.div>

            {/* ── ROLE-BASED ACTION PANEL ── */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              {currentRole === 'client' ? (
                <ClientActionPanel status={job.status} budget={job.budget} />
              ) : (
                <FreelancerActionPanel status={job.status} />
              )}
            </motion.div>
          </div>

          {/* ── RIGHT COLUMN (1/3) - Timeline ── */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-surface-low rounded-2xl border border-outline-variant/15 p-6 card-hover"
            >
              <h3 className="text-xs font-black uppercase tracking-widest text-on-surface-variant mb-6">Activity Timeline</h3>
              <div className="relative">
                <div className="absolute left-[11px] top-2 bottom-2 w-px bg-outline-variant/15" />
                <div className="space-y-5">
                  {timelineEvents.map((event, i) => {
                    const EventIcon = event.icon;
                    return (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 + i * 0.05 }}
                        className="flex items-start gap-3 relative"
                      >
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 z-10 ${
                          event.done ? 'bg-primary/15 border border-primary/30' : 'bg-surface-container border border-outline-variant/20'
                        }`}>
                          <EventIcon className={`w-3 h-3 ${event.done ? 'text-primary' : 'text-on-surface-variant/30'}`} />
                        </div>
                        <div className="flex-1 min-w-0 pt-0.5">
                          <p className={`text-xs font-bold ${event.done ? 'text-on-surface' : 'text-on-surface-variant/40'}`}>{event.label}</p>
                          <p className="text-[10px] text-on-surface-variant/50 font-medium">{event.time}</p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </motion.div>

            {/* Quick Info */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="bg-surface-low rounded-2xl border border-outline-variant/15 p-6 card-hover"
            >
              <h3 className="text-xs font-black uppercase tracking-widest text-on-surface-variant mb-5">Quick Info</h3>
              <div className="space-y-3">
                <QuickInfoRow label="Job ID" value={job.id} />
                <QuickInfoRow label="Network" value="Ethereum" />
                <QuickInfoRow label="Contract" value="0xABC...DEF" />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
// CLIENT ACTION PANEL
// ═══════════════════════════════════════════════════════════

function ClientActionPanel({ status, budget }: { status: string; budget: string }) {
  const [modalState, setModalState] = useState<'none' | 'loading' | 'success' | 'error'>('none');
  const [modalMessage, setModalMessage] = useState('');

  const simulateAction = (loadingMsg: string, successMsg: string) => {
    setModalState('loading');
    setModalMessage(loadingMsg);
    setTimeout(() => {
      setModalState('success');
      setModalMessage(successMsg);
    }, 2000);
  };

  if (status === 'open') {
    return (
      <>
        <div className="bg-surface-low rounded-2xl border border-warning/20 p-6 md:p-8 card-hover">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-9 h-9 rounded-lg bg-warning/10 border border-warning/20 flex items-center justify-center">
              <Coins className="w-4 h-4 text-warning" />
            </div>
            <div>
              <h3 className="font-bold">Deposit Funds</h3>
              <p className="text-xs text-on-surface-variant">Lock ETH into the escrow contract</p>
            </div>
          </div>
          <div className="bg-surface-container/50 rounded-xl p-5 border border-outline-variant/10 mb-5 text-center">
            <p className="text-3xl font-black text-warning glow-text">{budget} ETH</p>
            <p className="text-[10px] text-on-surface-variant font-medium mt-1">Will be locked in smart contract</p>
          </div>
          <button
            onClick={() => simulateAction('Locking funds in escrow...', `${budget} ETH locked successfully!`)}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-warning to-amber-500 text-surface font-bold text-sm transition-all hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(251,191,36,0.2)] hover:shadow-[0_0_30px_rgba(251,191,36,0.35)]"
          >
            <Lock className="w-4 h-4" />
            Deposit Funds
          </button>
        </div>
        <TransactionModal state={modalState} message={modalMessage} onClose={() => setModalState('none')} />
      </>
    );
  }

  if (status === 'funded') {
    return (
      <div className="bg-surface-low rounded-2xl border border-outline-variant/15 p-6 md:p-8 card-hover">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-9 h-9 rounded-lg bg-warning/10 border border-warning/20 flex items-center justify-center">
            <Shield className="w-4 h-4 text-warning" />
          </div>
          <div>
            <h3 className="font-bold">Waiting for Freelancer</h3>
            <p className="text-xs text-on-surface-variant">Funds are locked. The freelancer can start work.</p>
          </div>
        </div>
        <div className="bg-surface-container/50 rounded-xl p-5 border border-outline-variant/10">
          <div className="flex items-start gap-3">
            <Shield className="w-5 h-5 text-warning mt-0.5 shrink-0" />
            <div>
              <p className="text-sm text-on-surface mb-1 font-medium">Funds secured in smart contract</p>
              <p className="text-xs text-on-surface-variant">The freelancer is working on the deliverables. You'll be notified when proof is submitted.</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (status === 'proof_submitted') {
    return (
      <>
        <div className="bg-surface-low rounded-2xl border border-primary/20 p-6 md:p-8 card-hover">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
              <FileCheck className="w-4 h-4 text-primary" />
            </div>
            <div>
              <h3 className="font-bold">Review Submission</h3>
              <p className="text-xs text-on-surface-variant">Proof of work has been submitted</p>
            </div>
          </div>

          {/* Mock proof display */}
          <div className="bg-surface-container/50 rounded-xl p-5 border border-outline-variant/10 mb-6 space-y-4">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant block mb-2">Proof Link</span>
              <a href="#" className="flex items-center gap-2 text-primary text-sm font-medium hover:underline">
                <ExternalLink className="w-4 h-4" />
                https://figma.com/file/abc123
              </a>
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant block mb-2">Notes</span>
              <p className="text-sm text-on-surface/80">Completed the landing page design with all requested sections including hero, features, and footer.</p>
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant block mb-1">Submitted</span>
              <p className="text-xs text-on-surface-variant/60">{new Date().toLocaleString()}</p>
            </div>
          </div>

          <div className="h-px bg-outline-variant/10 mb-6" />

          <div className="space-y-3">
            <button
              onClick={() => simulateAction('Releasing funds from escrow...', 'Payment released to freelancer!')}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-success to-emerald-400 text-surface font-bold text-sm transition-all hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 btn-success-glow"
            >
              <CheckCircle2 className="w-4 h-4" />
              Approve & Release Payment
            </button>
            <div className="grid grid-cols-2 gap-3">
              <button className="py-3 rounded-xl bg-warning/10 text-warning border border-warning/20 font-bold text-sm hover:bg-warning/15 transition-all flex items-center justify-center gap-2">
                <RotateCcw className="w-4 h-4" />
                Revision
              </button>
              <button className="py-3 rounded-xl bg-error/5 text-error border border-error/20 font-bold text-sm hover:bg-error/10 transition-all flex items-center justify-center gap-2">
                <XCircle className="w-4 h-4" />
                Refund
              </button>
            </div>
          </div>
        </div>
        <TransactionModal state={modalState} message={modalMessage} onClose={() => setModalState('none')} />
      </>
    );
  }

  if (status === 'released') {
    return (
      <div className="bg-surface-low border border-success/20 rounded-2xl p-6 md:p-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-success/[0.02] pointer-events-none" />
        <div className="relative z-10 text-center space-y-5">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-success/10 border border-success/20 flex items-center justify-center">
            <PartyPopper className="w-8 h-8 text-success" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-success mb-1">Payment Released!</h3>
            <p className="text-sm text-on-surface-variant">Funds have been successfully transferred to the freelancer.</p>
          </div>
          <div className="bg-surface-container/50 rounded-xl p-4 border border-outline-variant/10 inline-flex items-center gap-2 mx-auto">
            <CheckCircle2 className="w-4 h-4 text-success" />
            <span className="text-xs text-on-surface-variant font-medium">Transaction completed on-chain</span>
          </div>
        </div>
      </div>
    );
  }

  return null;
}

// ═══════════════════════════════════════════════════════════
// FREELANCER ACTION PANEL
// ═══════════════════════════════════════════════════════════

function FreelancerActionPanel({ status }: { status: string }) {
  const [proofUrl, setProofUrl] = useState('');
  const [proofNotes, setProofNotes] = useState('');
  const [modalState, setModalState] = useState<'none' | 'loading' | 'success' | 'error'>('none');
  const [modalMessage, setModalMessage] = useState('');

  const simulateAction = (loadingMsg: string, successMsg: string) => {
    setModalState('loading');
    setModalMessage(loadingMsg);
    setTimeout(() => {
      setModalState('success');
      setModalMessage(successMsg);
    }, 2000);
  };

  if (status === 'open') {
    return (
      <div className="bg-surface-low rounded-2xl border border-outline-variant/15 p-6 md:p-8 card-hover">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-9 h-9 rounded-lg bg-surface-container flex items-center justify-center border border-outline-variant/20">
            <Clock className="w-4 h-4 text-on-surface-variant" />
          </div>
          <div>
            <h3 className="font-bold">Waiting for Deposit</h3>
            <p className="text-xs text-on-surface-variant">Client hasn't deposited funds yet</p>
          </div>
        </div>
        <div className="bg-surface-container/50 rounded-xl p-5 border border-outline-variant/10">
          <p className="text-sm text-on-surface-variant">The client needs to deposit funds before you can start working. You'll be notified when the escrow is funded.</p>
        </div>
      </div>
    );
  }

  if (status === 'funded') {
    return (
      <>
        <div className="bg-surface-low rounded-2xl border border-primary/20 p-6 md:p-8 card-hover">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
              <Upload className="w-4 h-4 text-primary" />
            </div>
            <div>
              <h3 className="font-bold">Submit Work Proof</h3>
              <p className="text-xs text-on-surface-variant">Complete the job and provide evidence</p>
            </div>
          </div>

          <div className="bg-primary/5 rounded-xl p-4 border border-primary/10 mb-6">
            <div className="flex items-start gap-3">
              <Shield className="w-5 h-5 text-primary mt-0.5 shrink-0" />
              <p className="text-xs text-on-surface-variant leading-relaxed">Funds are locked and ready. Submit your proof to trigger client review.</p>
            </div>
          </div>

          <div className="space-y-5">
            <div className="space-y-2">
              <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Proof URL</label>
              <input
                type="url"
                value={proofUrl}
                onChange={e => setProofUrl(e.target.value)}
                placeholder="Paste Figma / GitHub / Drive link"
                className="w-full bg-surface-lowest text-on-surface rounded-xl border border-outline-variant/20 focus:border-primary/50 focus:ring-2 focus:ring-primary/10 py-3.5 px-5 text-sm transition-all placeholder:text-on-surface-variant/30 outline-none"
              />
            </div>
            <div className="space-y-2">
              <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Notes</label>
              <textarea
                value={proofNotes}
                onChange={e => setProofNotes(e.target.value)}
                placeholder="Describe your work and deliverables"
                rows={3}
                className="w-full bg-surface-lowest text-on-surface rounded-xl border border-outline-variant/20 focus:border-primary/50 focus:ring-2 focus:ring-primary/10 py-3.5 px-5 text-sm transition-all placeholder:text-on-surface-variant/30 outline-none resize-none"
              />
            </div>
            <button
              onClick={() => simulateAction('Submitting proof on-chain...', 'Proof submitted successfully!')}
              disabled={!proofUrl}
              className="w-full py-3.5 rounded-xl btn-primary-gradient text-on-primary font-bold text-sm btn-glow transition-all hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:shadow-none flex items-center justify-center gap-2"
            >
              <Upload className="w-4 h-4" />
              Submit Proof
            </button>
          </div>
        </div>
        <TransactionModal state={modalState} message={modalMessage} onClose={() => setModalState('none')} />
      </>
    );
  }

  if (status === 'proof_submitted') {
    return (
      <div className="bg-surface-low rounded-2xl border border-outline-variant/15 p-6 md:p-8 card-hover">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
            <FileCheck className="w-4 h-4 text-primary" />
          </div>
          <div>
            <h3 className="font-bold">Waiting for Approval</h3>
            <p className="text-xs text-on-surface-variant">Your proof is under review</p>
          </div>
        </div>
        <div className="bg-surface-container/50 rounded-xl p-5 border border-outline-variant/10">
          <div className="flex items-start gap-3">
            <Shield className="w-5 h-5 text-primary mt-0.5 shrink-0" />
            <div>
              <p className="text-sm text-on-surface mb-1 font-medium">Your proof has been submitted</p>
              <p className="text-xs text-on-surface-variant">The client is reviewing your work. Payment will be released upon approval.</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (status === 'released') {
    return (
      <div className="bg-surface-low border border-success/20 rounded-2xl p-6 md:p-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-success/[0.02] pointer-events-none" />
        <div className="relative z-10 text-center space-y-5">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-success/10 border border-success/20 flex items-center justify-center">
            <PartyPopper className="w-8 h-8 text-success" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-success mb-1">Payment Received!</h3>
            <p className="text-sm text-on-surface-variant">The client approved your work and funds have been transferred to your wallet.</p>
          </div>
        </div>
      </div>
    );
  }

  return null;
}

// ═══════════════════════════════════════════════════════════
// SHARED COMPONENTS
// ═══════════════════════════════════════════════════════════

function InfoBlock({ icon: Icon, label, value, highlight }: { icon: typeof Coins; label: string; value: string; highlight?: boolean }) {
  return (
    <div className="bg-surface-container/50 rounded-xl p-4 border border-outline-variant/10">
      <div className="flex items-center gap-2 mb-1">
        <Icon className={`w-3.5 h-3.5 ${highlight ? 'text-primary' : 'text-on-surface-variant/50'}`} />
        <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">{label}</span>
      </div>
      <p className={`text-sm font-bold ${highlight ? 'text-primary glow-text' : 'text-on-surface'}`}>{value}</p>
    </div>
  );
}

function DetailRow({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex items-start justify-between gap-4 py-3 border-b border-outline-variant/8 last:border-b-0">
      <span className="text-xs font-bold text-on-surface-variant uppercase tracking-wider shrink-0">{label}</span>
      <div className="flex items-center gap-2 min-w-0">
        <span className={`text-sm text-on-surface/80 text-right truncate ${mono ? 'font-mono text-xs' : ''}`}>{value}</span>
        {mono && (
          <button onClick={handleCopy} className="p-1 rounded hover:bg-surface-high transition-colors shrink-0">
            {copied ? <Check className="w-3 h-3 text-success" /> : <Copy className="w-3 h-3 text-on-surface-variant/40" />}
          </button>
        )}
      </div>
    </div>
  );
}

function QuickInfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-xs text-on-surface-variant/60">{label}</span>
      <span className="text-xs font-mono text-on-surface-variant font-medium">{value}</span>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
// TRANSACTION MODAL
// ═══════════════════════════════════════════════════════════

function TransactionModal({ state, message, onClose }: { state: string; message: string; onClose: () => void }) {
  if (state === 'none') return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-surface/80 backdrop-blur-sm"
      onClick={state !== 'loading' ? onClose : undefined}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        onClick={e => e.stopPropagation()}
        className="bg-surface-low border border-outline-variant/20 rounded-2xl p-8 max-w-sm w-full text-center space-y-5 shadow-2xl"
      >
        {state === 'loading' && (
          <>
            <Loader2 className="w-12 h-12 text-primary mx-auto animate-spin" />
            <div>
              <h3 className="font-bold text-lg mb-1">Processing</h3>
              <p className="text-sm text-on-surface-variant">{message}</p>
            </div>
          </>
        )}
        {state === 'success' && (
          <>
            <div className="w-16 h-16 mx-auto rounded-full bg-success/10 border border-success/20 flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8 text-success" />
            </div>
            <div>
              <h3 className="font-bold text-lg mb-1 text-success">Success!</h3>
              <p className="text-sm text-on-surface-variant">{message}</p>
            </div>
            <button onClick={onClose} className="w-full py-3 rounded-xl bg-surface-container border border-outline-variant/20 text-sm font-bold text-on-surface-variant hover:bg-surface-high transition-colors">
              Close
            </button>
          </>
        )}
        {state === 'error' && (
          <>
            <div className="w-16 h-16 mx-auto rounded-full bg-error/10 border border-error/20 flex items-center justify-center">
              <AlertTriangle className="w-8 h-8 text-error" />
            </div>
            <div>
              <h3 className="font-bold text-lg mb-1 text-error">Error</h3>
              <p className="text-sm text-on-surface-variant">{message}</p>
            </div>
            <button onClick={onClose} className="w-full py-3 rounded-xl bg-surface-container border border-outline-variant/20 text-sm font-bold text-on-surface-variant hover:bg-surface-high transition-colors">
              Try Again
            </button>
          </>
        )}
      </motion.div>
    </motion.div>
  );
}
