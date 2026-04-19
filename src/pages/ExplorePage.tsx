import { motion } from 'motion/react';
import { Search, Star, Coins, Briefcase, Code, Clock, ArrowRight, User, ExternalLink, Filter } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { mockFreelancers, mockAvailableJobs } from '../data/mockData';
import { useState } from 'react';

export default function ExplorePage() {
  const { currentRole, walletConnected } = useApp();
  const navigate = useNavigate();

  // Client sees freelancers, Freelancer sees jobs
  const showFreelancers = !walletConnected || currentRole === 'client';

  return (
    <div className="relative min-h-[calc(100vh-64px)]">
      <div className="absolute top-20 -right-40 w-[500px] h-[500px] bg-primary/4 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 py-12 md:py-16 relative z-10 space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-2">
            {showFreelancers ? 'Explore Freelancers' : 'Browse Available Jobs'}
          </h1>
          <p className="text-on-surface-variant text-sm">
            {showFreelancers
              ? 'Find the right talent for your project. All payments secured by escrow.'
              : 'Find projects that match your skills. Get paid securely on completion.'
            }
          </p>
        </motion.div>

        {/* Content */}
        {showFreelancers ? <FreelancerGrid /> : <JobGrid />}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════
// FREELANCER GRID (Client view)
// ═══════════════════════════════════════════════

function FreelancerGrid() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('All');
  const skills = ['All', 'UI/UX', 'React', 'Solidity', 'Node.js', 'Branding'];

  const filtered = filter === 'All'
    ? mockFreelancers
    : mockFreelancers.filter(f => f.skills.some(s => s.toLowerCase().includes(filter.toLowerCase())));

  const gradients = [
    'from-indigo-500 to-purple-600',
    'from-cyan-500 to-blue-600',
    'from-emerald-500 to-teal-600',
    'from-amber-500 to-orange-600',
    'from-rose-500 to-pink-600',
    'from-violet-500 to-indigo-600',
  ];

  return (
    <div className="space-y-6">
      {/* Filter bar */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="flex items-center gap-2 flex-wrap"
      >
        <Filter className="w-4 h-4 text-on-surface-variant/40 mr-1" />
        {skills.map((skill) => (
          <button
            key={skill}
            onClick={() => setFilter(skill)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              filter === skill
                ? 'bg-primary/15 text-primary border border-primary/30'
                : 'bg-surface-low border border-outline-variant/15 text-on-surface-variant hover:text-primary hover:border-primary/20'
            }`}
          >
            {skill}
          </button>
        ))}
      </motion.div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((freelancer, i) => {
          const gradientIdx = freelancer.name.charCodeAt(0) % gradients.length;
          return (
            <motion.div
              key={freelancer.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 * i }}
              className="bg-surface-low border border-outline-variant/15 rounded-2xl p-5 card-hover group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/3 rounded-full blur-[50px] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="relative z-10 space-y-4">
                {/* Header */}
                <div className="flex items-center gap-3">
                  <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${gradients[gradientIdx]} flex items-center justify-center text-xs font-bold text-white`}>
                    {freelancer.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-sm truncate">{freelancer.name}</p>
                    <p className="text-[10px] text-on-surface-variant font-medium">{freelancer.role}</p>
                  </div>
                  <div className="flex items-center gap-1 text-warning">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <span className="text-xs font-bold">{freelancer.rating}</span>
                  </div>
                </div>

                {/* Wallet */}
                <p className="text-[10px] font-mono text-on-surface-variant/60 bg-surface-container/50 rounded-lg px-2.5 py-1.5 border border-outline-variant/10">
                  {freelancer.walletAddress}
                </p>

                {/* Skills */}
                <div className="flex flex-wrap gap-1.5">
                  {freelancer.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-0.5 rounded-md bg-surface-container/80 text-[10px] font-semibold text-on-surface-variant border border-outline-variant/10"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-2 border-t border-outline-variant/10">
                  <span className="text-[10px] text-on-surface-variant/50 font-medium">
                    {freelancer.jobsCompleted} jobs done
                  </span>
                  <button
                    onClick={() => navigate('/dashboard')}
                    className="px-4 py-2 rounded-lg btn-primary-gradient text-on-primary text-xs font-bold btn-glow transition-all hover:-translate-y-0.5 active:translate-y-0"
                  >
                    Hire
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════
// JOB GRID (Freelancer view)
// ═══════════════════════════════════════════════

function JobGrid() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('All');
  const statuses = ['All', 'Open', 'Funded'];

  const filtered = filter === 'All'
    ? mockAvailableJobs
    : mockAvailableJobs.filter(j => j.status.toLowerCase() === filter.toLowerCase());

  const statusStyles: Record<string, { color: string; bg: string; dot: string }> = {
    open:   { color: 'text-on-surface-variant', bg: 'bg-surface-high/60',  dot: 'bg-on-surface-variant/40' },
    funded: { color: 'text-warning',            bg: 'bg-warning/10',       dot: 'bg-warning animate-pulse' },
  };

  return (
    <div className="space-y-6">
      {/* Filter bar */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="flex items-center gap-2"
      >
        <Filter className="w-4 h-4 text-on-surface-variant/40 mr-1" />
        {statuses.map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              filter === status
                ? 'bg-primary/15 text-primary border border-primary/30'
                : 'bg-surface-low border border-outline-variant/15 text-on-surface-variant hover:text-primary hover:border-primary/20'
            }`}
          >
            {status}
          </button>
        ))}
      </motion.div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((job, i) => {
          const s = statusStyles[job.status] || statusStyles.open;
          return (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 * i }}
              className="bg-surface-low border border-outline-variant/15 rounded-2xl p-6 card-hover group relative overflow-hidden"
            >
              {job.status === 'funded' && (
                <div className="absolute top-0 right-0 w-28 h-28 bg-warning/5 rounded-full blur-[40px] pointer-events-none" />
              )}

              <div className="relative z-10 space-y-4">
                {/* Header */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold mb-1">{job.title}</h3>
                    <p className="text-xs text-on-surface-variant/70 line-clamp-2">{job.description}</p>
                  </div>
                  <span className={`shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border border-outline-variant/10 ${s.color} ${s.bg}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${s.dot}`} />
                    {job.status === 'funded' ? 'Funded' : 'Open'}
                  </span>
                </div>

                {/* Skills */}
                <div className="flex flex-wrap gap-1.5">
                  {job.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-0.5 rounded-md bg-surface-container/80 text-[10px] font-semibold text-on-surface-variant border border-outline-variant/10"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-2 border-t border-outline-variant/10">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1.5">
                      <Coins className="w-3.5 h-3.5 text-primary" />
                      <span className="font-bold text-primary">{job.budget} ETH</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <User className="w-3 h-3 text-on-surface-variant/40" />
                      <span className="text-[10px] font-mono text-on-surface-variant/50">{job.clientAddress}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => navigate('/dashboard')}
                    className="px-5 py-2 rounded-lg btn-primary-gradient text-on-primary text-xs font-bold btn-glow transition-all hover:-translate-y-0.5 active:translate-y-0"
                  >
                    {job.status === 'funded' ? 'Accept Job' : 'Apply'}
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
