import { motion } from 'motion/react';
import {
  ArrowRight, Search, Briefcase, Star, Coins, ExternalLink, User, Code,
  Sparkles, Shield, Clock, Lock, CheckCircle2, Zap, Link2Off, Gavel,
  HelpCircle, ChevronDown, Palette, Terminal, Globe, Hammer, Paperclip,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { mockFreelancers, mockAvailableJobs, mockClientJobs, mockFreelancerJobs } from '../data/mockData';
import type { Freelancer, MockJob } from '../data/mockData';
import { useState } from 'react';

export default function HomePage() {
  const { walletConnected, currentRole, connectWallet } = useApp();
  const navigate = useNavigate();

  if (!walletConnected) {
    return <LandingPage onConnect={connectWallet} />;
  }

  return currentRole === 'client' ? <ClientHome /> : <FreelancerHome />;
}

// ═══════════════════════════════════════════════════════════
// FULL LANDING PAGE (Marketing + Entry Point)
// ═══════════════════════════════════════════════════════════

function LandingPage({ onConnect }: { onConnect: () => void }) {
  const navigate = useNavigate();

  return (
    <div className="relative overflow-x-hidden">
      {/* Background blobs */}
      <div className="absolute top-1/4 -left-32 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-[500px] h-[500px] bg-primary-container/5 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute top-[60%] left-1/2 w-[400px] h-[400px] bg-primary/3 rounded-full blur-[200px] pointer-events-none" />

      {/* ───────── HERO ───────── */}
      <section className="relative pt-20 pb-24 px-6 lg:px-12 max-w-7xl mx-auto min-h-[calc(100vh-64px)] flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center w-full">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-10"
          >
            <div className="space-y-6">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-low border border-outline-variant/15 text-[10px] font-bold tracking-widest text-primary uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                Web3 Escrow Protocol
              </span>
              <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tighter leading-[0.9] glow-text">
                Freelance without<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-container">
                  trust issues
                </span>
              </h1>
              <p className="text-lg text-on-surface-variant max-w-2xl leading-relaxed">
                Secure payments using smart contract escrow. No middleman, no chasing invoices — funds are locked until you're satisfied with the work.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={onConnect}
                className="btn-primary-gradient text-on-primary font-bold px-10 py-4 rounded-xl btn-glow transition-all hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2"
              >
                Start a Job
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                onClick={() => navigate('/explore')}
                className="px-10 py-4 rounded-xl border border-outline-variant/20 text-on-surface-variant font-semibold hover:bg-surface-low hover:text-primary transition-all flex items-center justify-center gap-2"
              >
                <Search className="w-5 h-5" />
                Explore Jobs
              </button>
            </div>

            <div className="pt-10 grid grid-cols-3 gap-8 border-t border-outline-variant/10">
              {[
                { label: 'Secured', value: '$12M+' },
                { label: 'Contracts', value: '50k+' },
                { label: 'Platform Fees', value: '0%' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-3xl font-black text-primary mb-1 glow-text">{stat.value}</p>
                  <p className="text-[10px] text-on-surface-variant font-bold tracking-widest uppercase">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Hero Visual — Flow Diagram */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 relative hidden lg:block h-[560px]"
          >
            <div className="absolute inset-0 bg-surface-lowest rounded-2xl border border-outline-variant/10 p-8 flex flex-col justify-between ambient-shadow overflow-hidden group">
              <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none">
                <path d="M50 100 Q 200 150 400 50" fill="none" stroke="currentColor" strokeWidth="1" className="text-primary" />
                <path d="M0 300 Q 200 250 500 400" fill="none" stroke="currentColor" strokeWidth="1" className="text-primary" />
              </svg>

              {/* Client Card */}
              <div className="bg-surface-low rounded-xl p-5 w-4/5 self-start border border-outline-variant/10 relative z-10">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center border border-primary/20">
                    <User className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-bold">Client Wallet</p>
                    <p className="text-[10px] font-mono text-on-surface-variant">0x7F...9A2C</p>
                  </div>
                </div>
                <div className="h-1.5 w-full bg-surface-container rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 1.5, delay: 1 }}
                    className="h-full bg-primary rounded-full"
                  />
                </div>
              </div>

              {/* Contract Node */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 glass-overlay rounded-2xl p-6 border border-primary/30 z-20 shadow-[0_0_40px_rgba(129,140,248,0.15)] flex flex-col items-center justify-center gap-3 w-48 h-48 text-center">
                <Gavel className="w-12 h-12 text-primary drop-shadow-[0_0_15px_rgba(129,140,248,0.5)] animate-float" />
                <div>
                  <p className="text-xs font-black tracking-widest uppercase text-primary">Smart Contract</p>
                  <p className="text-[10px] text-on-surface-variant font-medium">Holding 0.01 ETH</p>
                </div>
              </div>

              {/* Freelancer Card */}
              <div className="bg-surface-low rounded-xl p-5 w-4/5 self-end border border-outline-variant/10 relative z-10 opacity-70">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center border border-outline-variant/20">
                    <Code className="w-5 h-5 text-on-surface-variant" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-on-surface-variant">Freelancer Wallet</p>
                    <p className="text-[10px] font-mono text-on-surface-variant/70">Awaiting Funds...</p>
                  </div>
                </div>
                <div className="h-1.5 w-full bg-surface-container rounded-full overflow-hidden">
                  <div className="h-full bg-primary w-0" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ───────── HOW IT WORKS ───────── */}
      <section className="py-24 px-6 lg:px-12 bg-surface-lowest/50 relative">
        <div className="max-w-5xl mx-auto space-y-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center space-y-4"
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/5 border border-primary/15 text-[10px] font-bold tracking-widest text-primary uppercase">
              Simple flow
            </span>
            <h2 className="text-4xl lg:text-5xl font-black tracking-tighter">How It Works</h2>
            <p className="text-lg text-on-surface-variant max-w-xl mx-auto">Three steps to trustless freelancing. No accounts, no middleman.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
            {/* Connector lines */}
            <div className="hidden md:block absolute top-16 left-[33%] right-[33%] h-px bg-gradient-to-r from-primary/20 via-primary/40 to-primary/20 z-0" />

            {[
              {
                step: '01',
                icon: Lock,
                title: 'Create & Fund Job',
                desc: 'Client creates a job and locks funds in a smart contract. Freelancer can see the funds are available.',
                color: 'from-indigo-500 to-purple-600',
              },
              {
                step: '02',
                icon: Hammer,
                title: 'Freelancer Works',
                desc: 'Freelancer completes the job and submits proof of work — a link, deliverable, or file.',
                color: 'from-cyan-500 to-blue-600',
              },
              {
                step: '03',
                icon: CheckCircle2,
                title: 'Approve & Release',
                desc: 'Client reviews the work and releases payment directly to the freelancer. Done.',
                color: 'from-emerald-500 to-teal-600',
              },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="bg-surface-low rounded-2xl p-8 border border-outline-variant/10 card-hover group relative z-10 text-center"
              >
                <div className={`w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                  <item.icon className="w-7 h-7 text-white" />
                </div>
                <span className="text-[10px] font-black text-primary tracking-widest uppercase mb-2 block">{item.step}</span>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Step Progress Row */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-surface-low rounded-2xl border border-outline-variant/10 flex items-center justify-center p-8 md:p-10 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-surface-lowest/50 backdrop-blur-sm" />
            <div className="relative z-10 flex items-center gap-4 md:gap-6 flex-wrap justify-center">
              {[
                { icon: Lock, label: 'Fund', active: true },
                { icon: Hammer, label: 'Work', active: false },
                { icon: Paperclip, label: 'Proof', active: false },
                { icon: Clock, label: 'Review', active: false },
                { icon: CheckCircle2, label: 'Release', active: false },
              ].map((s, i) => (
                <div key={s.label} className="flex items-center gap-3 md:gap-4">
                  <div className={`flex flex-col items-center gap-2 ${s.active ? '' : 'opacity-40'}`}>
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 ${s.active ? 'bg-primary/15 border-primary shadow-[0_0_15px_rgba(129,140,248,0.3)]' : 'bg-surface-container border-outline-variant/30'}`}>
                      <s.icon className={`w-4 h-4 ${s.active ? 'text-primary' : 'text-on-surface-variant'}`} />
                    </div>
                    <span className={`text-[9px] font-black uppercase tracking-widest ${s.active ? 'text-primary' : 'text-on-surface-variant'}`}>{s.label}</span>
                  </div>
                  {i < 4 && <div className="w-8 md:w-12 h-px bg-outline-variant/20" />}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ───────── FEATURES ───────── */}
      <section className="py-24 px-6 lg:px-12 relative">
        <div className="max-w-7xl mx-auto space-y-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row justify-between items-end gap-8 border-b border-outline-variant/10 pb-8"
          >
            <div className="space-y-4 max-w-2xl text-left">
              <h2 className="text-4xl lg:text-5xl font-black tracking-tighter">Why AmanahWorks?</h2>
              <p className="text-lg text-on-surface-variant">Built on immutable infrastructure, designed to protect both parties without relying on centralized arbitration.</p>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: Link2Off, title: 'No Middleman', desc: 'Direct peer-to-peer agreements. Smart contracts replace centralized platforms, taking 0% commission from your funds.' },
              { icon: Shield, title: 'Funds Locked Securely', desc: 'Your payment is held by immutable code, not people. The freelancer can see the funds are available before starting work.' },
              { icon: Zap, title: 'Transparent Transactions', desc: 'Every step is recorded on-chain. Both parties can verify the state of the escrow at any time — fully transparent.' },
            ].map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-surface-low rounded-2xl p-8 border border-outline-variant/10 flex flex-col gap-6 card-hover group min-h-[240px]"
              >
                <div className="w-12 h-12 rounded-xl bg-surface-container flex items-center justify-center border border-outline-variant/20 group-hover:scale-110 group-hover:border-primary/30 transition-all">
                  <f.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">{f.title}</h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">{f.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── USE CASES ───────── */}
      <section className="py-24 px-6 lg:px-12 bg-surface-lowest/50 relative">
        <div className="max-w-5xl mx-auto space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center space-y-4"
          >
            <h2 className="text-4xl lg:text-5xl font-black tracking-tighter">Built for Every Need</h2>
            <p className="text-lg text-on-surface-variant max-w-xl mx-auto">Whether you're hiring or freelancing, AmanahWorks has you covered.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: Palette, title: 'Hiring Designers', desc: 'Logo, UI/UX, brand identity — review deliverables before releasing payment.', tags: ['Figma', 'Design'] },
              { icon: Terminal, title: 'Hiring Developers', desc: 'Smart contracts, dApps, APIs — get code shipped with proof of delivery.', tags: ['Solidity', 'React'] },
              { icon: Globe, title: 'Remote Freelance', desc: 'Work with anyone, anywhere. Your wallet is your identity.', tags: ['Global', 'Web3'] },
            ].map((uc, i) => (
              <motion.div
                key={uc.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-surface-low rounded-2xl p-6 border border-outline-variant/10 card-hover group"
              >
                <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <uc.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-lg font-bold mb-2">{uc.title}</h3>
                <p className="text-sm text-on-surface-variant leading-relaxed mb-4">{uc.desc}</p>
                <div className="flex gap-2">
                  {uc.tags.map(t => (
                    <span key={t} className="px-2 py-0.5 rounded-md bg-surface-container/80 text-[10px] font-semibold text-on-surface-variant border border-outline-variant/10">{t}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── FAQ ───────── */}
      <section className="py-24 px-6 lg:px-12 relative">
        <div className="max-w-3xl mx-auto space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center space-y-4"
          >
            <h2 className="text-4xl lg:text-5xl font-black tracking-tighter">Frequently Asked</h2>
            <p className="text-lg text-on-surface-variant">Common questions about AmanahWorks escrow.</p>
          </motion.div>

          <div className="space-y-3">
            {[
              { q: 'How does escrow work?', a: 'Funds are locked in a smart contract when the client deposits. The freelancer completes the work and submits proof. The client reviews and releases payment — all on-chain, no middleman.' },
              { q: 'What if the work is not satisfactory?', a: 'The client can request a revision, and the freelancer resubmits their proof. If unresolvable, the client can trigger a refund — funds go back to the client wallet.' },
              { q: 'Do I need an account?', a: 'No. Your wallet is your identity. Connect with MetaMask, WalletConnect, or any EVM-compatible wallet to start using AmanahWorks immediately.' },
              { q: 'What fees does AmanahWorks charge?', a: 'Zero platform fees. You only pay the blockchain gas fee for on-chain transactions. The escrow contract itself charges nothing.' },
            ].map((faq, i) => (
              <FAQItem key={i} question={faq.q} answer={faq.a} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ───────── FINAL CTA ───────── */}
      <section className="py-24 px-6 lg:px-12 relative">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h2 className="text-4xl lg:text-5xl font-extrabold tracking-tighter">
              Start your first secure job <span className="text-primary glow-text">today</span>
            </h2>
            <p className="text-lg text-on-surface-variant max-w-xl mx-auto">
              Release payment only when satisfied. No middleman. Trust the code.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <button
              onClick={onConnect}
              className="btn-primary-gradient text-on-primary font-bold px-12 py-4 rounded-xl btn-glow transition-all hover:-translate-y-0.5 active:translate-y-0 inline-flex items-center gap-2 text-lg"
            >
              Start a Job
              <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>
          <div className="flex items-center justify-center gap-6 pt-4">
            <span className="flex items-center gap-2 text-xs text-on-surface-variant/60">
              <Shield className="w-4 h-4" />
              Smart contract secured
            </span>
            <span className="flex items-center gap-2 text-xs text-on-surface-variant/60">
              <Zap className="w-4 h-4" />
              Powered by blockchain
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}

// ── FAQ Accordion ──
function FAQItem({ question, answer, index }: { question: string; answer: string; index: number }) {
  const [open, setOpen] = useState(index === 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      className="bg-surface-low border border-outline-variant/15 rounded-2xl overflow-hidden card-hover"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 text-left"
      >
        <span className="font-bold text-sm flex items-center gap-3">
          <HelpCircle className="w-4 h-4 text-primary shrink-0" />
          {question}
        </span>
        <ChevronDown className={`w-4 h-4 text-on-surface-variant shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          className="px-5 pb-5 pt-0"
        >
          <p className="text-sm text-on-surface-variant leading-relaxed pl-7">{answer}</p>
        </motion.div>
      )}
    </motion.div>
  );
}

// ═══════════════════════════════════════════════════════════
// CLIENT HOME (Dashboard view when connected)
// ═══════════════════════════════════════════════════════════

function ClientHome() {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-[calc(100vh-64px)]">
      <div className="absolute top-20 -right-40 w-[500px] h-[500px] bg-primary/4 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 py-12 md:py-16 relative z-10 space-y-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6"
        >
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-[10px] font-bold tracking-widest text-primary uppercase">
                <User className="w-3 h-3" />
                Client
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-2">
              Hire freelancers without trust issues
            </h1>
            <p className="text-on-surface-variant text-sm">
              Funds are locked until work is done. Browse talent, create jobs, pay securely.
            </p>
          </div>
          <button
            onClick={() => navigate('/create-job')}
            className="btn-primary-gradient text-on-primary font-bold px-6 py-3 rounded-xl btn-glow transition-all hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2 text-sm shrink-0"
          >
            <Briefcase className="w-4 h-4" />
            Start New Job
          </button>
        </motion.div>

        {mockClientJobs.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
          >
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-bold flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-primary" />
                My Active Jobs
              </h2>
              <button onClick={() => navigate('/dashboard')} className="text-xs text-primary font-semibold hover:underline flex items-center gap-1">
                View All <ArrowRight className="w-3 h-3" />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {mockClientJobs.map((job, i) => (
                <motion.div key={job.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * i }}>
                  <MyJobCard job={job} role="client" />
                </motion.div>
              ))}
            </div>
          </motion.section>
        )}

        <motion.section initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-bold flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-primary" />
              Explore Freelancers
            </h2>
            <button onClick={() => navigate('/explore')} className="text-xs text-primary font-semibold hover:underline flex items-center gap-1">
              See All <ArrowRight className="w-3 h-3" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {mockFreelancers.slice(0, 6).map((freelancer, i) => (
              <motion.div key={freelancer.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * i }}>
                <FreelancerCard freelancer={freelancer} />
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
// FREELANCER HOME
// ═══════════════════════════════════════════════════════════

function FreelancerHome() {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-[calc(100vh-64px)]">
      <div className="absolute top-20 -left-40 w-[500px] h-[500px] bg-primary-container/4 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 py-12 md:py-16 relative z-10 space-y-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6"
        >
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary-container/10 border border-primary-container/20 text-[10px] font-bold tracking-widest text-primary-container uppercase">
                <Code className="w-3 h-3" />
                Freelancer
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-2">
              Find jobs and get paid securely
            </h1>
            <p className="text-on-surface-variant text-sm">
              Submit proof to unlock payment. Smart contracts guarantee you get paid.
            </p>
          </div>
          <button
            onClick={() => navigate('/explore')}
            className="btn-primary-gradient text-on-primary font-bold px-6 py-3 rounded-xl btn-glow transition-all hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2 text-sm shrink-0"
          >
            <Search className="w-4 h-4" />
            Browse Jobs
          </button>
        </motion.div>

        {mockFreelancerJobs.length > 0 && (
          <motion.section initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-bold flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-primary" />
                My Jobs
              </h2>
              <button onClick={() => navigate('/dashboard')} className="text-xs text-primary font-semibold hover:underline flex items-center gap-1">
                View All <ArrowRight className="w-3 h-3" />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {mockFreelancerJobs.map((job, i) => (
                <motion.div key={job.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * i }}>
                  <MyJobCard job={job} role="freelancer" />
                </motion.div>
              ))}
            </div>
          </motion.section>
        )}

        <motion.section initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-bold flex items-center gap-2">
              <Search className="w-4 h-4 text-primary" />
              Available Jobs
            </h2>
            <button onClick={() => navigate('/explore')} className="text-xs text-primary font-semibold hover:underline flex items-center gap-1">
              See All <ArrowRight className="w-3 h-3" />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {mockAvailableJobs.slice(0, 4).map((job, i) => (
              <motion.div key={job.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * i }}>
                <AvailableJobCard job={job} />
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
// SHARED CARD COMPONENTS
// ═══════════════════════════════════════════════════════════

const statusStyles: Record<string, { label: string; color: string; bg: string; dot: string }> = {
  open:             { label: 'Open',             color: 'text-on-surface-variant', bg: 'bg-surface-high/60',     dot: 'bg-on-surface-variant/40' },
  funded:           { label: 'Funded',           color: 'text-warning',           bg: 'bg-warning/10',          dot: 'bg-warning animate-pulse' },
  in_progress:      { label: 'In Progress',      color: 'text-primary',           bg: 'bg-primary/10',          dot: 'bg-primary animate-pulse' },
  proof_submitted:  { label: 'Proof Submitted',  color: 'text-primary',           bg: 'bg-primary/10',          dot: 'bg-primary animate-pulse' },
  released:         { label: 'Released',         color: 'text-success',           bg: 'bg-success/10',          dot: 'bg-success' },
  refunded:         { label: 'Refunded',         color: 'text-error',             bg: 'bg-error/10',            dot: 'bg-error' },
};

function StatusBadge({ status }: { status: string }) {
  const s = statusStyles[status] || statusStyles.open;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border border-outline-variant/10 ${s.color} ${s.bg}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${s.dot}`} />
      {s.label}
    </span>
  );
}

function FreelancerCard({ freelancer }: { freelancer: Freelancer }) {
  const navigate = useNavigate();
  const gradients = [
    'from-indigo-500 to-purple-600', 'from-cyan-500 to-blue-600', 'from-emerald-500 to-teal-600',
    'from-amber-500 to-orange-600', 'from-rose-500 to-pink-600', 'from-violet-500 to-indigo-600',
  ];
  const gIdx = freelancer.name.charCodeAt(0) % gradients.length;

  return (
    <div className="bg-surface-low border border-outline-variant/15 rounded-2xl p-5 card-hover group relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/3 rounded-full blur-[50px] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="relative z-10 space-y-4">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${gradients[gIdx]} flex items-center justify-center text-xs font-bold text-white`}>
            {freelancer.avatar}
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-bold text-sm truncate">{freelancer.name}</p>
            <p className="text-[10px] text-on-surface-variant font-medium">{freelancer.role}</p>
          </div>
          <div className="flex items-center gap-1 text-warning">
            <Star className="w-3 h-3 fill-current" />
            <span className="text-xs font-bold">{freelancer.rating}</span>
          </div>
        </div>
        <p className="text-[10px] font-mono text-on-surface-variant/60 bg-surface-container/50 rounded-lg px-2.5 py-1.5 border border-outline-variant/10">{freelancer.walletAddress}</p>
        <div className="flex flex-wrap gap-1.5">
          {freelancer.skills.map((skill) => (
            <span key={skill} className="px-2 py-0.5 rounded-md bg-surface-container/80 text-[10px] font-semibold text-on-surface-variant border border-outline-variant/10">{skill}</span>
          ))}
        </div>
        <div className="flex items-center justify-between pt-1">
          <span className="text-[10px] text-on-surface-variant/50 font-medium">{freelancer.jobsCompleted} jobs completed</span>
          <button onClick={() => navigate('/create-job')} className="px-4 py-2 rounded-lg btn-primary-gradient text-on-primary text-xs font-bold btn-glow transition-all hover:-translate-y-0.5 active:translate-y-0">Hire</button>
        </div>
      </div>
    </div>
  );
}

function MyJobCard({ job, role }: { job: MockJob; role: 'client' | 'freelancer' }) {
  const navigate = useNavigate();
  let ctaLabel = 'View Details';
  if (role === 'freelancer') {
    if (job.status === 'funded') ctaLabel = 'Start Work';
    else if (job.status === 'in_progress') ctaLabel = 'Submit Proof';
    else if (job.status === 'proof_submitted') ctaLabel = 'Waiting Approval';
    else if (job.status === 'released') ctaLabel = 'Completed ✓';
  }
  const isCompleted = job.status === 'released';

  return (
    <div className={`bg-surface-low border rounded-2xl p-5 card-hover relative overflow-hidden ${isCompleted ? 'border-success/15' : 'border-outline-variant/15'}`}>
      {isCompleted && <div className="absolute top-0 right-0 w-28 h-28 bg-success/5 rounded-full blur-[40px] pointer-events-none" />}
      <div className="relative z-10 space-y-3">
        <div className="flex items-start justify-between">
          <h3 className="font-bold text-sm">{job.title}</h3>
          <StatusBadge status={job.status} />
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5"><Coins className="w-3 h-3 text-primary" /><span className="text-sm font-bold text-primary">{job.budget} ETH</span></div>
          <span className="text-[10px] text-on-surface-variant/50 font-mono">{role === 'client' ? job.freelancerAddress : job.clientAddress}</span>
        </div>
        <button
          onClick={() => navigate(`/job/${job.id}`)}
          disabled={job.status === 'released' && role === 'freelancer'}
          className={`w-full py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
            isCompleted ? 'bg-success/10 text-success border border-success/20 cursor-default' : 'bg-surface-container border border-outline-variant/15 text-on-surface-variant hover:border-primary/30 hover:text-primary'
          }`}
        >
          {ctaLabel}
          {!isCompleted && <ExternalLink className="w-3 h-3" />}
        </button>
      </div>
    </div>
  );
}

function AvailableJobCard({ job }: { job: MockJob }) {
  const navigate = useNavigate();
  return (
    <div className="bg-surface-low border border-outline-variant/15 rounded-2xl p-5 card-hover group relative overflow-hidden">
      <div className="relative z-10 space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-sm mb-1">{job.title}</h3>
            <p className="text-xs text-on-surface-variant/70 line-clamp-2">{job.description}</p>
          </div>
          <StatusBadge status={job.status} />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {job.skills.map((skill) => (
            <span key={skill} className="px-2 py-0.5 rounded-md bg-surface-container/80 text-[10px] font-semibold text-on-surface-variant border border-outline-variant/10">{skill}</span>
          ))}
        </div>
        <div className="flex items-center justify-between pt-1 border-t border-outline-variant/10">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5"><Coins className="w-3 h-3 text-primary" /><span className="text-sm font-bold text-primary">{job.budget} ETH</span></div>
            <div className="flex items-center gap-1.5"><Clock className="w-3 h-3 text-on-surface-variant/40" /><span className="text-[10px] text-on-surface-variant/50 font-medium">{job.createdAt}</span></div>
          </div>
          <button onClick={() => navigate(`/job/${job.id}`)} className="px-4 py-2 rounded-lg btn-primary-gradient text-on-primary text-xs font-bold btn-glow transition-all hover:-translate-y-0.5 active:translate-y-0">
            {job.status === 'funded' ? 'Accept Job' : 'Apply'}
          </button>
        </div>
      </div>
    </div>
  );
}
