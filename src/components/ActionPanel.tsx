import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  UserPlus, Coins, Upload, CheckCircle2, RotateCcw, 
  XCircle, ExternalLink, FileCheck, Shield, Lock,
  AlertTriangle, PartyPopper
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function ActionPanel() {
  const { job, currentRole, createJob, depositFunds, submitProof, approveAndRelease, requestRevision, refund, resetJob } = useApp();

  return (
    <motion.div
      key={job.status}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {job.status === 'idle' && <CreateJobPanel createJob={createJob} />}
      {job.status === 'open' && <DepositPanel depositFunds={depositFunds} />}
      {job.status === 'funded' && currentRole === 'freelancer' && <SubmitProofPanel submitProof={submitProof} />}
      {job.status === 'funded' && currentRole === 'client' && <WorkInProgressPanel />}
      {job.status === 'revision' && <RevisionPanel currentRole={currentRole} submitProof={submitProof} />}
      {job.status === 'proof_submitted' && currentRole === 'client' && (
        <ReviewPanel 
          proof={job.proof} 
          approveAndRelease={approveAndRelease} 
          requestRevision={requestRevision} 
          refund={refund} 
        />
      )}
      {job.status === 'proof_submitted' && currentRole === 'freelancer' && <WaitingApprovalPanel />}
      {job.status === 'released' && <ReleasedPanel resetJob={resetJob} />}
      {job.status === 'refunded' && <RefundedPanel resetJob={resetJob} />}
    </motion.div>
  );
}

// ─────── IDLE: Create Job ───────
function CreateJobPanel({ createJob }: { createJob: (title: string, addr: string) => void }) {
  const [title, setTitle] = useState('Design Landing Page');
  const [freelancerAddr, setFreelancerAddr] = useState('');

  return (
    <div className="bg-surface-low border border-outline-variant/15 rounded-2xl p-6 md:p-8 card-hover">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
          <UserPlus className="w-4 h-4 text-primary" />
        </div>
        <div>
          <h3 className="font-bold">Create Job</h3>
          <p className="text-xs text-on-surface-variant">Define the escrow agreement</p>
        </div>
      </div>
      <div className="space-y-5">
        <div className="space-y-2">
          <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Job Title</label>
          <input
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="e.g. Design Landing Page"
            className="w-full bg-surface-lowest text-on-surface rounded-xl border border-outline-variant/20 focus:border-primary/50 focus:ring-2 focus:ring-primary/10 py-3.5 px-5 text-sm transition-all placeholder:text-on-surface-variant/30 outline-none"
          />
        </div>
        <div className="space-y-2">
          <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Freelancer Address</label>
          <input
            type="text"
            value={freelancerAddr}
            onChange={e => setFreelancerAddr(e.target.value)}
            placeholder="0x..."
            className="w-full bg-surface-lowest text-on-surface rounded-xl border border-outline-variant/20 focus:border-primary/50 focus:ring-2 focus:ring-primary/10 py-3.5 px-5 text-sm font-mono transition-all placeholder:text-on-surface-variant/30 outline-none"
          />
        </div>
        <button
          onClick={() => createJob(title, freelancerAddr)}
          disabled={!title}
          className="w-full py-3.5 rounded-xl btn-primary-gradient text-on-primary font-bold text-sm btn-glow transition-all hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:shadow-none flex items-center justify-center gap-2"
        >
          <Lock className="w-4 h-4" />
          Create Job
        </button>
      </div>
    </div>
  );
}

// ─────── OPEN: Deposit ───────
function DepositPanel({ depositFunds }: { depositFunds: (amount: string) => void }) {
  const [amount, setAmount] = useState('0.01');

  return (
    <div className="bg-surface-low border border-outline-variant/15 rounded-2xl p-6 md:p-8 card-hover">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-9 h-9 rounded-lg bg-warning/10 border border-warning/20 flex items-center justify-center">
          <Coins className="w-4 h-4 text-warning" />
        </div>
        <div>
          <h3 className="font-bold">Deposit Funds</h3>
          <p className="text-xs text-on-surface-variant">Lock ETH in the smart contract</p>
        </div>
      </div>
      <div className="space-y-5">
        <div className="space-y-2">
          <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Amount (ETH)</label>
          <input
            type="number"
            value={amount}
            step="0.001"
            onChange={e => setAmount(e.target.value)}
            placeholder="0.00"
            className="w-full bg-surface-lowest text-on-surface rounded-xl border border-outline-variant/20 focus:border-primary/50 focus:ring-2 focus:ring-primary/10 py-3.5 px-5 text-2xl font-black transition-all placeholder:text-on-surface-variant/30 outline-none"
          />
        </div>
        <button
          onClick={() => depositFunds(amount)}
          disabled={!amount || parseFloat(amount) <= 0}
          className="w-full py-3.5 rounded-xl bg-gradient-to-r from-warning to-amber-500 text-surface font-bold text-sm transition-all hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-y-0 flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(251,191,36,0.2)] hover:shadow-[0_0_30px_rgba(251,191,36,0.35)]"
        >
          <Lock className="w-4 h-4" />
          Deposit Funds
        </button>
      </div>
    </div>
  );
}

// ─────── FUNDED (Client view): Work in Progress ───────
function WorkInProgressPanel() {
  return (
    <div className="bg-surface-low border border-outline-variant/15 rounded-2xl p-6 md:p-8 card-hover">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-9 h-9 rounded-lg bg-warning/10 border border-warning/20 flex items-center justify-center">
          <Shield className="w-4 h-4 text-warning" />
        </div>
        <div>
          <h3 className="font-bold">Work in Progress</h3>
          <p className="text-xs text-on-surface-variant">Awaiting freelancer submission</p>
        </div>
      </div>
      <div className="bg-surface-container/50 rounded-xl p-5 border border-outline-variant/10">
        <div className="flex items-start gap-3">
          <Shield className="w-5 h-5 text-warning mt-0.5 shrink-0" />
          <div>
            <p className="text-sm text-on-surface mb-1 font-medium">Funds are locked in the smart contract</p>
            <p className="text-xs text-on-surface-variant">The freelancer is working on the job. You'll be notified when proof is submitted.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─────── FUNDED (Freelancer view): Submit Proof ───────
function SubmitProofPanel({ submitProof }: { submitProof: (url: string, notes: string) => void }) {
  const [url, setUrl] = useState('');
  const [notes, setNotes] = useState('');

  return (
    <div className="bg-surface-low border border-outline-variant/15 rounded-2xl p-6 md:p-8 card-hover">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
          <Upload className="w-4 h-4 text-primary" />
        </div>
        <div>
          <h3 className="font-bold">Submit Work Proof</h3>
          <p className="text-xs text-on-surface-variant">Provide evidence that the job is completed</p>
        </div>
      </div>
      <div className="space-y-5">
        <div className="space-y-2">
          <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Proof URL</label>
          <input
            type="url"
            value={url}
            onChange={e => setUrl(e.target.value)}
            placeholder="Paste Figma / GitHub / Drive link"
            className="w-full bg-surface-lowest text-on-surface rounded-xl border border-outline-variant/20 focus:border-primary/50 focus:ring-2 focus:ring-primary/10 py-3.5 px-5 text-sm transition-all placeholder:text-on-surface-variant/30 outline-none"
          />
        </div>
        <div className="space-y-2">
          <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Notes</label>
          <textarea
            value={notes}
            onChange={e => setNotes(e.target.value)}
            placeholder="Describe your work"
            rows={3}
            className="w-full bg-surface-lowest text-on-surface rounded-xl border border-outline-variant/20 focus:border-primary/50 focus:ring-2 focus:ring-primary/10 py-3.5 px-5 text-sm transition-all placeholder:text-on-surface-variant/30 outline-none resize-none"
          />
        </div>
        <button
          onClick={() => submitProof(url, notes)}
          disabled={!url}
          className="w-full py-3.5 rounded-xl btn-primary-gradient text-on-primary font-bold text-sm btn-glow transition-all hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:shadow-none flex items-center justify-center gap-2"
        >
          <Upload className="w-4 h-4" />
          Submit Proof
        </button>
      </div>
    </div>
  );
}

// ─────── PROOF SUBMITTED (Client view): Review ───────
function ReviewPanel({ proof, approveAndRelease, requestRevision, refund }: any) {
  return (
    <div className="bg-surface-low border border-outline-variant/15 rounded-2xl p-6 md:p-8 card-hover">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
          <FileCheck className="w-4 h-4 text-primary" />
        </div>
        <div>
          <h3 className="font-bold">Review Work Submission</h3>
          <p className="text-xs text-on-surface-variant">Client approval required before payment release</p>
        </div>
      </div>

      {/* Proof Display */}
      {proof && (
        <div className="bg-surface-container/50 rounded-xl p-5 border border-outline-variant/10 mb-6 space-y-4">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant block mb-2">Proof Link</span>
            <a 
              href={proof.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-primary text-sm font-medium hover:underline"
            >
              <ExternalLink className="w-4 h-4" />
              {proof.url}
            </a>
          </div>
          {proof.notes && (
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant block mb-2">Notes</span>
              <p className="text-sm text-on-surface/80">{proof.notes}</p>
            </div>
          )}
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant block mb-1">Submitted</span>
            <p className="text-xs text-on-surface-variant/60">{proof.timestamp.toLocaleString()}</p>
          </div>
        </div>
      )}

      {/* Divider */}
      <div className="h-px bg-outline-variant/10 mb-6" />

      {/* Actions */}
      <div className="space-y-3">
        <button
          onClick={approveAndRelease}
          className="w-full py-3.5 rounded-xl bg-gradient-to-r from-success to-emerald-400 text-surface font-bold text-sm transition-all hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 btn-success-glow"
        >
          <CheckCircle2 className="w-4 h-4" />
          Approve & Release Payment
        </button>
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={requestRevision}
            className="py-3 rounded-xl bg-warning/10 text-warning border border-warning/20 font-bold text-sm hover:bg-warning/15 transition-all flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            Revision
          </button>
          <button
            onClick={refund}
            className="py-3 rounded-xl bg-error/5 text-error border border-error/20 font-bold text-sm hover:bg-error/10 transition-all flex items-center justify-center gap-2"
          >
            <XCircle className="w-4 h-4" />
            Refund
          </button>
        </div>
        <p className="text-xs text-on-surface-variant/50 text-center pt-1">
          Client approval is required before payment is released
        </p>
      </div>
    </div>
  );
}

// ─────── PROOF SUBMITTED (Freelancer view): Waiting ───────
function WaitingApprovalPanel() {
  return (
    <div className="bg-surface-low border border-outline-variant/15 rounded-2xl p-6 md:p-8 card-hover">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
          <FileCheck className="w-4 h-4 text-primary" />
        </div>
        <div>
          <h3 className="font-bold">Proof Submitted</h3>
          <p className="text-xs text-on-surface-variant">Awaiting client review</p>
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

// ─────── REVISION ───────
function RevisionPanel({ currentRole, submitProof }: { currentRole: string; submitProof: (url: string, notes: string) => void }) {
  const [url, setUrl] = useState('');
  const [notes, setNotes] = useState('');

  return (
    <div className="bg-surface-low border border-outline-variant/15 rounded-2xl p-6 md:p-8 card-hover">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-9 h-9 rounded-lg bg-warning/10 border border-warning/20 flex items-center justify-center">
          <AlertTriangle className="w-4 h-4 text-warning" />
        </div>
        <div>
          <h3 className="font-bold">Revision Requested</h3>
          <p className="text-xs text-on-surface-variant">Client requested changes</p>
        </div>
      </div>
      
      <div className="bg-warning/5 border border-warning/15 rounded-xl p-4 mb-5">
        <p className="text-sm text-warning/80">The client has requested revisions. Status is back to "Work in Progress".</p>
      </div>

      {currentRole === 'freelancer' && (
        <div className="space-y-5">
          <div className="space-y-2">
            <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Updated Proof URL</label>
            <input
              type="url"
              value={url}
              onChange={e => setUrl(e.target.value)}
              placeholder="Paste updated link"
              className="w-full bg-surface-lowest text-on-surface rounded-xl border border-outline-variant/20 focus:border-primary/50 focus:ring-2 focus:ring-primary/10 py-3.5 px-5 text-sm transition-all placeholder:text-on-surface-variant/30 outline-none"
            />
          </div>
          <div className="space-y-2">
            <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Notes</label>
            <textarea
              value={notes}
              onChange={e => setNotes(e.target.value)}
              placeholder="Describe the changes made"
              rows={2}
              className="w-full bg-surface-lowest text-on-surface rounded-xl border border-outline-variant/20 focus:border-primary/50 focus:ring-2 focus:ring-primary/10 py-3.5 px-5 text-sm transition-all placeholder:text-on-surface-variant/30 outline-none resize-none"
            />
          </div>
          <button
            onClick={() => submitProof(url, notes)}
            disabled={!url}
            className="w-full py-3.5 rounded-xl btn-primary-gradient text-on-primary font-bold text-sm btn-glow transition-all hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:shadow-none flex items-center justify-center gap-2"
          >
            <Upload className="w-4 h-4" />
            Resubmit Proof
          </button>
        </div>
      )}

      {currentRole === 'client' && (
        <div className="bg-surface-container/50 rounded-xl p-5 border border-outline-variant/10">
          <div className="flex items-start gap-3">
            <Shield className="w-5 h-5 text-warning mt-0.5 shrink-0" />
            <div>
              <p className="text-sm text-on-surface mb-1 font-medium">Awaiting freelancer revision</p>
              <p className="text-xs text-on-surface-variant">The freelancer is making the requested changes.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─────── RELEASED ───────
function ReleasedPanel({ resetJob }: { resetJob: () => void }) {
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
        <button
          onClick={resetJob}
          className="w-full py-3.5 rounded-xl btn-primary-gradient text-on-primary font-bold text-sm btn-glow transition-all hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 mt-2"
        >
          Start New Job
        </button>
      </div>
    </div>
  );
}

// ─────── REFUNDED ───────
function RefundedPanel({ resetJob }: { resetJob: () => void }) {
  return (
    <div className="bg-surface-low border border-error/20 rounded-2xl p-6 md:p-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-error/[0.02] pointer-events-none" />
      <div className="relative z-10 text-center space-y-5">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-error/10 border border-error/20 flex items-center justify-center">
          <XCircle className="w-8 h-8 text-error" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-error mb-1">Funds Refunded</h3>
          <p className="text-sm text-on-surface-variant">The escrowed funds have been returned to your wallet.</p>
        </div>
        <button
          onClick={resetJob}
          className="w-full py-3.5 rounded-xl btn-primary-gradient text-on-primary font-bold text-sm btn-glow transition-all hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 mt-2"
        >
          Start New Job
        </button>
      </div>
    </div>
  );
}
