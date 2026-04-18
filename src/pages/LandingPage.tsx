import { motion } from 'motion/react';
import { PlayCircle, ShieldCheck, Zap, Link2Off, Gavel, Code, User, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function LandingPage() {
  const navigate = useNavigate();
  const { walletConnected, connectWallet } = useApp();

  const handleStartJob = () => {
    if (walletConnected) {
      navigate('/dashboard');
    } else {
      connectWallet();
      // Navigate after brief delay to let modal show
      setTimeout(() => navigate('/dashboard'), 1500);
    }
  };

  return (
    <div className="relative overflow-x-hidden">
      {/* Background Blobs */}
      <div className="absolute top-1/4 -left-32 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-[500px] h-[500px] bg-primary-container/5 rounded-full blur-[160px] pointer-events-none" />

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 px-6 lg:px-12 max-w-7xl mx-auto flex items-center min-h-[calc(100vh-64px)]">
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
                Hire freelancers<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-container">
                  without trust issues
                </span>
              </h1>
              <p className="text-lg text-on-surface-variant max-w-2xl leading-relaxed">
                Secure payments with smart contract escrow. No middleman, no chasing invoices—funds are locked until you're satisfied with the work.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button 
                onClick={handleStartJob}
                className="btn-primary-gradient text-on-primary font-bold px-10 py-4 rounded-xl btn-glow transition-all hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2"
              >
                Start a Job
                <ArrowRight className="w-5 h-5" />
              </button>
              <button 
                onClick={() => navigate('/dashboard')}
                className="px-10 py-4 rounded-xl border border-outline-variant/20 text-on-surface-variant font-semibold hover:bg-surface-low hover:text-primary transition-all flex items-center justify-center gap-2"
              >
                <PlayCircle className="w-5 h-5" />
                View Demo
              </button>
            </div>

            <div className="pt-12 grid grid-cols-3 gap-8 border-t border-outline-variant/10">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-3xl font-black text-primary mb-1 glow-text">{stat.value}</p>
                  <p className="text-[10px] text-on-surface-variant font-bold tracking-widest uppercase">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Hero Interaction Graphic */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 relative hidden lg:block h-[560px]"
          >
            <div className="absolute inset-0 bg-surface-lowest rounded-2xl border border-outline-variant/10 p-8 flex flex-col justify-between ambient-shadow overflow-hidden group">
              {/* Decorative background lines */}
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

      {/* Features Grid */}
      <section className="py-24 px-6 lg:px-12 bg-surface-lowest/50 relative">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8 border-b border-outline-variant/10 pb-8">
            <div className="space-y-4 max-w-2xl text-left">
              <h2 className="text-4xl lg:text-5xl font-black tracking-tighter">Why AmanahWorks?</h2>
              <p className="text-lg text-on-surface-variant">Built on immutable infrastructure, designed to protect both parties without relying on centralized arbitration.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <FeatureCard 
              icon={Link2Off}
              title="No Middleman"
              description="Direct peer-to-peer agreements. Smart contracts replace centralized platforms, taking 0% commission from your funds."
            />
            <FeatureCard 
              icon={ShieldCheck}
              title="Funds Locked Securely"
              description="Your payment is held by immutable code, not people. The freelancer can see the funds are available before starting work."
            />
            <FeatureCard 
              icon={Zap}
              title="Pay Only When Satisfied"
              description="Review work before releasing payment. Release only when you approve, or request a revision—full control in your hands."
            />
          </div>

          {/* Flow Diagram */}
          <div className="bg-surface-low rounded-2xl border border-outline-variant/10 flex items-center justify-center p-8 md:p-12 relative overflow-hidden">
            <div className="absolute inset-0 bg-surface-lowest/50 backdrop-blur-sm" />
            <div className="relative z-10 w-full flex items-center justify-between gap-4 max-w-3xl">
              <FlowStep number={1} label="Client" status="active" />
              <FlowConnector label="Deploy" />
              <FlowStep number={2} label="Smart Contract" status="locked" isLarge />
              <FlowConnector label="Execute" />
              <FlowStep number={3} label="Freelancer" status="pending" />
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA Section */}
      <section className="py-24 px-6 lg:px-12 relative">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h2 className="text-4xl lg:text-5xl font-extrabold tracking-tighter">
              Ready to hire with <span className="text-primary glow-text">confidence</span>?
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
              onClick={handleStartJob}
              className="btn-primary-gradient text-on-primary font-bold px-12 py-4 rounded-xl btn-glow transition-all hover:-translate-y-0.5 active:translate-y-0 inline-flex items-center gap-2 text-lg"
            >
              Start a Job
              <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>
          <div className="flex items-center justify-center gap-6 pt-4">
            <span className="flex items-center gap-2 text-xs text-on-surface-variant/60">
              <ShieldCheck className="w-4 h-4" />
              Smart contract secured
            </span>
            <span className="flex items-center gap-2 text-xs text-on-surface-variant/60">
              <Zap className="w-4 h-4" />
              Instant release on approval
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}

const stats = [
  { label: 'Secured', value: '$12M+' },
  { label: 'Contracts', value: '50k+' },
  { label: 'Platform Fees', value: '0%' },
];

function FeatureCard({ icon: Icon, title, description }: any) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-surface-low rounded-2xl p-8 border border-outline-variant/10 flex flex-col gap-6 card-hover group min-h-[240px]"
    >
      <div className="w-12 h-12 rounded-xl bg-surface-container flex items-center justify-center border border-outline-variant/20 group-hover:scale-110 group-hover:border-primary/30 transition-all">
        <Icon className="w-6 h-6 text-primary" />
      </div>
      <div>
        <h3 className="text-xl font-bold mb-2">{title}</h3>
        <p className="text-sm text-on-surface-variant leading-relaxed">{description}</p>
      </div>
    </motion.div>
  );
}

function FlowStep({ number, label, status, isLarge }: any) {
  const isActive = status === 'locked';
  return (
    <div className={`flex flex-col items-center gap-3 ${isLarge ? 'w-1/3' : 'w-1/4'}`}>
      <div className={`rounded-full flex items-center justify-center relative transition-all duration-500 ${
        isActive 
          ? 'w-16 h-16 bg-surface-container border-2 border-primary shadow-[0_0_30px_rgba(129,140,248,0.15)]' 
          : 'w-14 h-14 bg-surface-container border border-outline-variant/30'
      }`}>
        <span className={`font-black text-xl ${isActive ? 'text-primary' : 'text-on-surface-variant'}`}>{number}</span>
        {status === 'active' && <div className="absolute -right-1 -top-1 w-3 h-3 bg-primary-container rounded-full shadow-[0_0_10px_rgba(99,102,241,0.5)]" />}
      </div>
      <p className={`text-[10px] font-black text-center uppercase tracking-widest ${isActive ? 'text-primary' : 'text-on-surface-variant'}`}>
        {label}
      </p>
    </div>
  );
}

function FlowConnector({ label }: { label: string }) {
  return (
    <div className="flex-grow h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent relative mx-2">
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-surface-lowest backdrop-blur-md px-2 text-[8px] font-black text-primary/60 tracking-widest uppercase">
        {label}
      </div>
    </div>
  );
}
