import { useState } from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import {
  Briefcase, Coins, User, Calendar, FileText, Tag, ChevronDown,
  Lock, Info, CheckCircle2, ArrowRight, Shield, RotateCcw,
  Loader2, AlertTriangle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

type FormStep = 'form' | 'review' | 'depositing';

interface JobFormData {
  title: string;
  description: string;
  category: string;
  budget: string;
  freelancerAddress: string;
  deadline: string;
  deliverables: string;
  revisionLimit: string;
}

const categories = ['Design', 'Development', 'Marketing', 'Smart Contract', 'Content', 'Other'];
const revisionOptions = ['1x', '2x', '3x', 'Unlimited'];

export default function CreateJobPage() {
  const navigate = useNavigate();
  const { createJob, depositFunds } = useApp();
  const [step, setStep] = useState<FormStep>('form');
  const [modalState, setModalState] = useState<'none' | 'loading' | 'success'>('none');
  const [modalMessage, setModalMessage] = useState('');

  const [form, setForm] = useState<JobFormData>({
    title: '',
    description: '',
    category: 'Design',
    budget: '',
    freelancerAddress: '',
    deadline: '',
    deliverables: '',
    revisionLimit: '2x',
  });

  const updateField = (field: keyof JobFormData, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const isValid = form.title.trim() && form.description.trim() && form.budget && parseFloat(form.budget) > 0;

  const handleCreateJob = () => {
    setModalState('loading');
    setModalMessage('Deploying smart contract...');
    setTimeout(() => {
      createJob(form.title, form.freelancerAddress);
      setModalState('success');
      setModalMessage('Job created on-chain!');
      setTimeout(() => {
        setModalState('none');
        setStep('review');
      }, 1500);
    }, 2000);
  };

  const handleDeposit = () => {
    setModalState('loading');
    setModalMessage('Locking funds in escrow...');
    setTimeout(() => {
      depositFunds(form.budget);
      setModalState('success');
      setModalMessage(`${form.budget} ETH locked successfully!`);
      setTimeout(() => {
        setModalState('none');
        navigate('/dashboard');
      }, 1500);
    }, 2000);
  };

  return (
    <div className="relative min-h-[calc(100vh-64px)]">
      <div className="absolute top-20 -right-40 w-[500px] h-[500px] bg-primary/4 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-20 -left-40 w-[400px] h-[400px] bg-primary-container/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-3xl mx-auto px-6 py-10 relative z-10 space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
              <Briefcase className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">Create New Job</h1>
              <p className="text-sm text-on-surface-variant">Define the scope, budget, and expectations for your escrow agreement.</p>
            </div>
          </div>

          {/* Progress Steps */}
          <div className="flex items-center gap-3 pt-4">
            <StepPill label="1. Details" active={step === 'form'} done={step !== 'form'} />
            <div className="w-8 h-px bg-outline-variant/20" />
            <StepPill label="2. Review" active={step === 'review'} done={step === 'depositing'} />
            <div className="w-8 h-px bg-outline-variant/20" />
            <StepPill label="3. Deposit" active={step === 'depositing'} done={false} />
          </div>
        </motion.div>

        {/* ── FORM STEP ── */}
        {step === 'form' && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* Basic Info */}
            <div className="bg-surface-low rounded-2xl border border-outline-variant/15 p-6 md:p-8 card-hover space-y-6">
              <SectionHeader icon={FileText} title="Basic Information" />

              <FormField label="Job Title" required>
                <input
                  type="text"
                  value={form.title}
                  onChange={e => updateField('title', e.target.value)}
                  placeholder="e.g. Design Landing Page for DeFi Protocol"
                  className="input-base"
                />
              </FormField>

              <FormField label="Description" required>
                <textarea
                  value={form.description}
                  onChange={e => updateField('description', e.target.value)}
                  placeholder="Explain the job requirements, expected deliverables, and any specific instructions..."
                  rows={4}
                  className="input-base resize-none"
                />
              </FormField>

              <FormField label="Category">
                <div className="relative">
                  <select
                    value={form.category}
                    onChange={e => updateField('category', e.target.value)}
                    className="input-base appearance-none cursor-pointer"
                  >
                    {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant pointer-events-none" />
                </div>
              </FormField>
            </div>

            {/* Budget & Payment */}
            <div className="bg-surface-low rounded-2xl border border-outline-variant/15 p-6 md:p-8 card-hover space-y-6">
              <SectionHeader icon={Coins} title="Budget & Payment" />

              <FormField label="Budget (ETH)" required>
                <div className="relative">
                  <input
                    type="number"
                    value={form.budget}
                    step="0.01"
                    min="0"
                    onChange={e => updateField('budget', e.target.value)}
                    placeholder="0.00"
                    className="input-base text-2xl font-black pr-16"
                  />
                  <span className="absolute right-5 top-1/2 -translate-y-1/2 text-sm font-bold text-primary">ETH</span>
                </div>
              </FormField>

              <FormField label="Freelancer Address">
                <input
                  type="text"
                  value={form.freelancerAddress}
                  onChange={e => updateField('freelancerAddress', e.target.value)}
                  placeholder="0x... (leave empty to assign later)"
                  className="input-base font-mono text-sm"
                />
              </FormField>
            </div>

            {/* Expectations */}
            <div className="bg-surface-low rounded-2xl border border-outline-variant/15 p-6 md:p-8 card-hover space-y-6">
              <SectionHeader icon={Tag} title="Expectations" />

              <FormField label="Deadline">
                <input
                  type="date"
                  value={form.deadline}
                  onChange={e => updateField('deadline', e.target.value)}
                  className="input-base"
                />
              </FormField>

              <FormField label="Expected Deliverables">
                <input
                  type="text"
                  value={form.deliverables}
                  onChange={e => updateField('deliverables', e.target.value)}
                  placeholder="e.g. Figma link, GitHub repo, Drive file"
                  className="input-base"
                />
              </FormField>

              <FormField label="Revision Limit">
                <div className="flex gap-2">
                  {revisionOptions.map(opt => (
                    <button
                      key={opt}
                      onClick={() => updateField('revisionLimit', opt)}
                      className={`px-4 py-2.5 rounded-xl text-xs font-bold border transition-all ${
                        form.revisionLimit === opt
                          ? 'bg-primary/10 border-primary/30 text-primary'
                          : 'bg-surface-container border-outline-variant/15 text-on-surface-variant hover:border-primary/20'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </FormField>
            </div>

            {/* Helper text */}
            <div className="flex items-start gap-3 px-2">
              <Info className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="text-xs text-on-surface-variant">Funds will be locked in a smart contract after deposit.</p>
                <p className="text-xs text-on-surface-variant">Payment is only released after you approve the work.</p>
              </div>
            </div>

            {/* CTA */}
            <button
              onClick={handleCreateJob}
              disabled={!isValid}
              className="w-full py-4 rounded-xl btn-primary-gradient text-on-primary font-bold text-sm btn-glow transition-all hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:shadow-none flex items-center justify-center gap-2"
            >
              <Lock className="w-4 h-4" />
              Create Job
            </button>
          </motion.div>
        )}

        {/* ── REVIEW STEP ── */}
        {step === 'review' && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="bg-surface-low rounded-2xl border border-success/20 p-6 md:p-8 card-hover relative overflow-hidden">
              <div className="absolute inset-0 bg-success/[0.02] pointer-events-none" />
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-9 h-9 rounded-lg bg-success/10 border border-success/20 flex items-center justify-center">
                    <CheckCircle2 className="w-4 h-4 text-success" />
                  </div>
                  <div>
                    <h3 className="font-bold text-success">Job Created Successfully!</h3>
                    <p className="text-xs text-on-surface-variant">Your job is now on-chain. Next step: deposit funds.</p>
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  <ReviewRow label="Title" value={form.title} />
                  <ReviewRow label="Category" value={form.category} />
                  <ReviewRow label="Budget" value={`${form.budget} ETH`} highlight />
                  <ReviewRow label="Freelancer" value={form.freelancerAddress || 'Not assigned yet'} />
                  {form.deadline && <ReviewRow label="Deadline" value={form.deadline} />}
                  {form.deliverables && <ReviewRow label="Deliverables" value={form.deliverables} />}
                  <ReviewRow label="Revisions" value={form.revisionLimit} />
                </div>
              </div>
            </div>

            <div className="bg-surface-low rounded-2xl border border-warning/20 p-6 md:p-8 card-hover">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-9 h-9 rounded-lg bg-warning/10 border border-warning/20 flex items-center justify-center">
                  <Coins className="w-4 h-4 text-warning" />
                </div>
                <div>
                  <h3 className="font-bold">Deposit Funds</h3>
                  <p className="text-xs text-on-surface-variant">Lock funds in the smart contract escrow</p>
                </div>
              </div>

              <div className="bg-surface-container/50 rounded-xl p-6 border border-outline-variant/10 mb-6 text-center">
                <p className="text-4xl font-black text-warning glow-text">{form.budget} ETH</p>
                <p className="text-xs text-on-surface-variant font-medium mt-2">Will be locked until work is approved</p>
              </div>

              <div className="flex items-start gap-3 p-4 bg-warning/5 rounded-xl border border-warning/10 mb-6">
                <Shield className="w-5 h-5 text-warning mt-0.5 shrink-0" />
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Funds are held securely in the smart contract. They will only be released to the freelancer after you approve their work submission.
                </p>
              </div>

              <button
                onClick={handleDeposit}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-warning to-amber-500 text-surface font-bold text-sm transition-all hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(251,191,36,0.2)] hover:shadow-[0_0_30px_rgba(251,191,36,0.35)]"
              >
                <Lock className="w-4 h-4" />
                Deposit {form.budget} ETH
              </button>
            </div>
          </motion.div>
        )}

        {/* Transaction Modal */}
        <TransactionModal state={modalState} message={modalMessage} />
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
// SHARED COMPONENTS
// ═══════════════════════════════════════════════════════════

function StepPill({ label, active, done }: { label: string; active: boolean; done: boolean }) {
  return (
    <span className={`px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest border transition-all ${
      done
        ? 'bg-success/10 border-success/20 text-success'
        : active
          ? 'bg-primary/10 border-primary/20 text-primary'
          : 'bg-surface-container border-outline-variant/15 text-on-surface-variant/50'
    }`}>
      {done ? '✓ ' : ''}{label}
    </span>
  );
}

function SectionHeader({ icon: Icon, title }: { icon: typeof FileText; title: string }) {
  return (
    <div className="flex items-center gap-2 pb-2 border-b border-outline-variant/10">
      <Icon className="w-4 h-4 text-primary" />
      <h3 className="text-xs font-black uppercase tracking-widest text-on-surface-variant">{title}</h3>
    </div>
  );
}

function FormField({ label, children, required }: { label: string; children: React.ReactNode; required?: boolean }) {
  return (
    <div className="space-y-2">
      <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">
        {label}
        {required && <span className="text-error ml-1">*</span>}
      </label>
      {children}
    </div>
  );
}

function ReviewRow({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="flex items-center justify-between py-2.5 border-b border-outline-variant/8 last:border-b-0">
      <span className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">{label}</span>
      <span className={`text-sm ${highlight ? 'font-black text-primary glow-text' : 'font-medium text-on-surface/80'}`}>{value}</span>
    </div>
  );
}

function TransactionModal({ state, message }: { state: string; message: string }) {
  if (state === 'none') return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-surface/80 backdrop-blur-sm"
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-surface-low border border-outline-variant/20 rounded-2xl p-8 max-w-sm w-full text-center space-y-5 shadow-2xl"
      >
        {state === 'loading' && (
          <>
            <Loader2 className="w-12 h-12 text-primary mx-auto animate-spin" />
            <div>
              <h3 className="font-bold text-lg mb-1">Processing</h3>
              <p className="text-sm text-on-surface-variant">{message}</p>
            </div>
            <p className="text-[10px] text-on-surface-variant/50">Waiting for wallet confirmation...</p>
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
          </>
        )}
      </motion.div>
    </motion.div>
  );
}
