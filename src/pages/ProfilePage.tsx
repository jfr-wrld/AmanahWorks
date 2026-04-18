import { useState } from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { 
  User, Mail, Briefcase, Star, Coins, Calendar, 
  Edit3, Save, X, Plus, Trash2, Wallet, Shield,
  CheckCircle, Award, TrendingUp
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function ProfilePage() {
  const navigate = useNavigate();
  const { user, isAuthenticated, updateProfile, logout } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    fullName: '',
    bio: '',
    skills: [] as string[],
  });
  const [newSkill, setNewSkill] = useState('');

  if (!isAuthenticated || !user) {
    navigate('/login');
    return null;
  }

  const startEditing = () => {
    setEditData({
      fullName: user.fullName,
      bio: user.bio,
      skills: [...user.skills],
    });
    setIsEditing(true);
  };

  const cancelEditing = () => {
    setIsEditing(false);
    setNewSkill('');
  };

  const saveProfile = () => {
    updateProfile(editData);
    setIsEditing(false);
    setNewSkill('');
  };

  const addSkill = () => {
    const trimmed = newSkill.trim();
    if (trimmed && !editData.skills.includes(trimmed)) {
      setEditData(prev => ({ ...prev, skills: [...prev.skills, trimmed] }));
      setNewSkill('');
    }
  };

  const removeSkill = (skill: string) => {
    setEditData(prev => ({ ...prev, skills: prev.skills.filter(s => s !== skill) }));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addSkill();
    }
  };

  const initials = user.fullName
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="relative min-h-[calc(100vh-64px)]">
      {/* Background */}
      <div className="absolute top-20 -right-40 w-[500px] h-[500px] bg-primary/3 rounded-full blur-[160px] pointer-events-none" />

      {/* Profile Banner */}
      <div className="relative bg-surface-lowest border-b border-outline-variant/10">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 left-1/4 w-[600px] h-[200px] bg-gradient-to-r from-primary/8 via-primary-container/5 to-transparent rounded-full blur-[80px]" />
        </div>
        <div className="max-w-4xl mx-auto px-6 pt-12 pb-20 relative z-10">
          <div className="flex items-end gap-6">
            {/* Avatar */}
            <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-primary to-primary-container flex items-center justify-center text-3xl font-black text-on-primary shadow-[0_0_30px_rgba(129,140,248,0.2)] border-4 border-surface">
              {initials}
            </div>
            <div className="flex-1 pb-1">
              <div className="flex items-center gap-3 mb-1">
                <h1 className="text-2xl font-black tracking-tight">{user.fullName}</h1>
                <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border ${
                  user.role === 'freelancer' 
                    ? 'text-primary bg-primary/10 border-primary/20' 
                    : 'text-warning bg-warning/10 border-warning/20'
                }`}>
                  {user.role === 'freelancer' ? '💻 Freelancer' : '👤 Client'}
                </span>
              </div>
              <p className="text-sm text-on-surface-variant">{user.email}</p>
            </div>
            {!isEditing ? (
              <button
                onClick={startEditing}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface-low border border-outline-variant/20 text-sm font-medium text-on-surface-variant hover:text-primary hover:border-primary/30 transition-all"
              >
                <Edit3 className="w-4 h-4" />
                Edit Profile
              </button>
            ) : (
              <div className="flex gap-2">
                <button
                  onClick={cancelEditing}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface-low border border-outline-variant/20 text-sm font-medium text-on-surface-variant hover:text-error hover:border-error/30 transition-all"
                >
                  <X className="w-4 h-4" />
                  Cancel
                </button>
                <button
                  onClick={saveProfile}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl btn-primary-gradient text-on-primary text-sm font-semibold btn-glow transition-all hover:-translate-y-0.5 active:translate-y-0"
                >
                  <Save className="w-4 h-4" />
                  Save
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 -mt-8 pb-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Stats Cards */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-4 gap-4"
          >
            <StatCard
              icon={CheckCircle}
              label="Completed Jobs"
              value={String(user.completedJobs)}
              color="text-success"
              bgColor="bg-success/10"
              borderColor="border-success/20"
            />
            <StatCard
              icon={Coins}
              label="Total Earned"
              value={`${user.totalEarned} ETH`}
              color="text-primary"
              bgColor="bg-primary/10"
              borderColor="border-primary/20"
            />
            <StatCard
              icon={Star}
              label="Rating"
              value={user.rating > 0 ? `${user.rating}/5.0` : 'N/A'}
              color="text-warning"
              bgColor="bg-warning/10"
              borderColor="border-warning/20"
            />
            <StatCard
              icon={Calendar}
              label="Member Since"
              value={user.joinedAt.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
              color="text-on-surface-variant"
              bgColor="bg-surface-high/50"
              borderColor="border-outline-variant/20"
            />
          </motion.div>

          {/* Left Column: About + Skills */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* About */}
            <div className="bg-surface-low border border-outline-variant/15 rounded-2xl p-6 card-hover">
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <User className="w-4 h-4 text-primary" />
                About
              </h3>
              {isEditing ? (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Full Name</label>
                    <input
                      type="text"
                      value={editData.fullName}
                      onChange={e => setEditData(prev => ({ ...prev, fullName: e.target.value }))}
                      className="w-full bg-surface-lowest text-on-surface rounded-xl border border-outline-variant/20 focus:border-primary/50 focus:ring-2 focus:ring-primary/10 py-3 px-4 text-sm transition-all outline-none"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Bio</label>
                    <textarea
                      value={editData.bio}
                      onChange={e => setEditData(prev => ({ ...prev, bio: e.target.value }))}
                      placeholder="Tell us about yourself..."
                      rows={4}
                      className="w-full bg-surface-lowest text-on-surface rounded-xl border border-outline-variant/20 focus:border-primary/50 focus:ring-2 focus:ring-primary/10 py-3 px-4 text-sm transition-all placeholder:text-on-surface-variant/30 outline-none resize-none"
                    />
                  </div>
                </div>
              ) : (
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  {user.bio || 'No bio added yet. Click "Edit Profile" to add one.'}
                </p>
              )}
            </div>

            {/* Skills */}
            <div className="bg-surface-low border border-outline-variant/15 rounded-2xl p-6 card-hover">
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <Award className="w-4 h-4 text-primary" />
                Skills & Expertise
              </h3>
              {isEditing ? (
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {editData.skills.map(skill => (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary/10 border border-primary/20 text-sm text-primary font-medium"
                      >
                        {skill}
                        <button
                          onClick={() => removeSkill(skill)}
                          className="hover:text-error transition-colors"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newSkill}
                      onChange={e => setNewSkill(e.target.value)}
                      onKeyDown={handleKeyDown}
                      placeholder="Add a skill..."
                      className="flex-1 bg-surface-lowest text-on-surface rounded-xl border border-outline-variant/20 focus:border-primary/50 focus:ring-2 focus:ring-primary/10 py-2.5 px-4 text-sm transition-all placeholder:text-on-surface-variant/30 outline-none"
                    />
                    <button
                      onClick={addSkill}
                      disabled={!newSkill.trim()}
                      className="px-4 py-2.5 rounded-xl bg-primary/10 border border-primary/20 text-primary text-sm font-medium hover:bg-primary/15 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {user.skills.length > 0 ? (
                    user.skills.map(skill => (
                      <span
                        key={skill}
                        className="px-3 py-1.5 rounded-lg bg-surface-container border border-outline-variant/15 text-sm text-on-surface-variant font-medium"
                      >
                        {skill}
                      </span>
                    ))
                  ) : (
                    <p className="text-sm text-on-surface-variant/50">No skills added yet.</p>
                  )}
                </div>
              )}
            </div>
          </motion.div>

          {/* Right Column: Wallet + Actions */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="space-y-6"
          >
            {/* Wallet */}
            <div className="bg-surface-low border border-outline-variant/15 rounded-2xl p-6 card-hover">
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <Wallet className="w-4 h-4 text-primary" />
                Wallet
              </h3>
              <div className="bg-surface-container/50 rounded-xl p-4 border border-outline-variant/10 mb-4">
                <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant/60 block mb-1.5">Address</span>
                <p className="text-sm font-mono text-primary">{user.walletAddress}</p>
              </div>
              <div className="flex items-center gap-2 text-xs text-on-surface-variant/50">
                <Shield className="w-3.5 h-3.5" />
                Secured by blockchain
              </div>
            </div>

            {/* Activity */}
            <div className="bg-surface-low border border-outline-variant/15 rounded-2xl p-6 card-hover">
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-primary" />
                Recent Activity
              </h3>
              <div className="space-y-3">
                {user.completedJobs > 0 ? (
                  <>
                    <ActivityItem text="Completed: Design Landing Page" time="2 days ago" status="success" />
                    <ActivityItem text="Received 0.01 ETH payout" time="2 days ago" status="success" />
                    <ActivityItem text="Submitted proof for review" time="3 days ago" status="info" />
                  </>
                ) : (
                  <p className="text-sm text-on-surface-variant/50">No recent activity.</p>
                )}
              </div>
            </div>

            {/* Logout */}
            <button
              onClick={() => { logout(); navigate('/'); }}
              className="w-full py-3 rounded-xl bg-error/5 text-error border border-error/15 font-medium text-sm hover:bg-error/10 transition-all"
            >
              Sign Out
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, color, bgColor, borderColor }: any) {
  return (
    <div className={`${bgColor} border ${borderColor} rounded-2xl p-5 card-hover`}>
      <div className="flex items-center gap-2 mb-2">
        <Icon className={`w-4 h-4 ${color}`} />
        <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant/60">{label}</span>
      </div>
      <p className={`text-xl font-black ${color}`}>{value}</p>
    </div>
  );
}

function ActivityItem({ text, time, status }: { text: string; time: string; status: 'success' | 'info' }) {
  return (
    <div className="flex items-start gap-3">
      <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${status === 'success' ? 'bg-success' : 'bg-primary'}`} />
      <div className="flex-1 min-w-0">
        <p className="text-sm text-on-surface/80 truncate">{text}</p>
        <p className="text-xs text-on-surface-variant/40">{time}</p>
      </div>
    </div>
  );
}
