import { useState } from 'react';
import { motion } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, ArrowRight, UserPlus, User, Loader2 } from 'lucide-react';
import { useAuth, type RegisterData } from '../context/AuthContext';

export default function RegisterPage() {
  const navigate = useNavigate();
  const { register, isLoading, authError, clearError } = useAuth();
  const [formData, setFormData] = useState<RegisterData & { confirmPassword: string }>({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'client',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [localError, setLocalError] = useState('');

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setLocalError('');
    clearError();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError('');
    clearError();

    if (formData.password.length < 6) {
      setLocalError('Password must be at least 6 characters');
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setLocalError('Passwords do not match');
      return;
    }

    const success = await register({
      fullName: formData.fullName,
      email: formData.email,
      password: formData.password,
      role: formData.role,
    });
    
    if (success) {
      navigate('/dashboard');
    }
  };

  const errorMsg = localError || authError;

  return (
    <div className="relative min-h-[calc(100vh-64px)] flex items-center justify-center px-6 py-20">
      {/* Background */}
      <div className="absolute top-1/3 -right-32 w-[400px] h-[400px] bg-primary/4 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/3 -left-32 w-[400px] h-[400px] bg-primary-container/4 rounded-full blur-[140px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md relative z-10"
      >
        {/* Header */}
        <div className="text-center mb-10">
          <div className="w-14 h-14 mx-auto mb-6 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center">
            <UserPlus className="w-7 h-7 text-primary" />
          </div>
          <h1 className="text-3xl font-black tracking-tight mb-2">Create Account</h1>
          <p className="text-on-surface-variant text-sm">
            Join AmanahWorks and start earning securely
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-surface-low border border-outline-variant/15 rounded-2xl p-8 card-hover">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Error */}
            {errorMsg && (
              <motion.div
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-error/10 border border-error/20 rounded-xl p-4 text-sm text-error"
              >
                {errorMsg}
              </motion.div>
            )}

            {/* Full Name */}
            <div className="space-y-2">
              <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">
                Full Name
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <User className="w-4 h-4 text-on-surface-variant/50 group-focus-within:text-primary transition-colors" />
                </div>
                <input
                  type="text"
                  value={formData.fullName}
                  onChange={e => handleChange('fullName', e.target.value)}
                  placeholder="Ahmad Rizki"
                  required
                  className="w-full bg-surface-lowest text-on-surface rounded-xl border border-outline-variant/20 focus:border-primary/50 focus:ring-2 focus:ring-primary/10 py-3.5 pl-11 pr-5 text-sm transition-all placeholder:text-on-surface-variant/30 outline-none"
                />
              </div>
            </div>

            {/* Email */}
            <div className="space-y-2">
              <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">
                Email Address
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Mail className="w-4 h-4 text-on-surface-variant/50 group-focus-within:text-primary transition-colors" />
                </div>
                <input
                  type="email"
                  value={formData.email}
                  onChange={e => handleChange('email', e.target.value)}
                  placeholder="name@email.com"
                  required
                  className="w-full bg-surface-lowest text-on-surface rounded-xl border border-outline-variant/20 focus:border-primary/50 focus:ring-2 focus:ring-primary/10 py-3.5 pl-11 pr-5 text-sm transition-all placeholder:text-on-surface-variant/30 outline-none"
                />
              </div>
            </div>

            {/* Role Selector */}
            <div className="space-y-2">
              <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">
                I want to
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handleChange('role', 'client')}
                  className={`py-3.5 rounded-xl border text-sm font-semibold transition-all flex items-center justify-center gap-2 ${
                    formData.role === 'client'
                      ? 'bg-primary/10 border-primary/30 text-primary shadow-[0_0_15px_rgba(129,140,248,0.1)]'
                      : 'bg-surface-container border-outline-variant/20 text-on-surface-variant hover:border-outline-variant/40'
                  }`}
                >
                  👤 Hire Talent
                </button>
                <button
                  type="button"
                  onClick={() => handleChange('role', 'freelancer')}
                  className={`py-3.5 rounded-xl border text-sm font-semibold transition-all flex items-center justify-center gap-2 ${
                    formData.role === 'freelancer'
                      ? 'bg-primary/10 border-primary/30 text-primary shadow-[0_0_15px_rgba(129,140,248,0.1)]'
                      : 'bg-surface-container border-outline-variant/20 text-on-surface-variant hover:border-outline-variant/40'
                  }`}
                >
                  💻 Find Work
                </button>
              </div>
            </div>

            {/* Password */}
            <div className="space-y-2">
              <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">
                Password
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock className="w-4 h-4 text-on-surface-variant/50 group-focus-within:text-primary transition-colors" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={e => handleChange('password', e.target.value)}
                  placeholder="Min. 6 characters"
                  required
                  minLength={6}
                  className="w-full bg-surface-lowest text-on-surface rounded-xl border border-outline-variant/20 focus:border-primary/50 focus:ring-2 focus:ring-primary/10 py-3.5 pl-11 pr-12 text-sm transition-all placeholder:text-on-surface-variant/30 outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-on-surface-variant/50 hover:text-on-surface-variant transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div className="space-y-2">
              <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">
                Confirm Password
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock className="w-4 h-4 text-on-surface-variant/50 group-focus-within:text-primary transition-colors" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={formData.confirmPassword}
                  onChange={e => handleChange('confirmPassword', e.target.value)}
                  placeholder="Re-enter password"
                  required
                  className="w-full bg-surface-lowest text-on-surface rounded-xl border border-outline-variant/20 focus:border-primary/50 focus:ring-2 focus:ring-primary/10 py-3.5 pl-11 pr-5 text-sm transition-all placeholder:text-on-surface-variant/30 outline-none"
                />
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading || !formData.fullName || !formData.email || !formData.password || !formData.confirmPassword}
              className="w-full py-3.5 rounded-xl btn-primary-gradient text-on-primary font-bold text-sm btn-glow transition-all hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:shadow-none flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Creating account...
                </>
              ) : (
                <>
                  Create Account
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            {/* Terms */}
            <p className="text-[11px] text-on-surface-variant/50 text-center leading-relaxed">
              By creating an account, you agree to our{' '}
              <span className="text-primary/70 cursor-pointer hover:text-primary">Terms of Service</span>
              {' '}and{' '}
              <span className="text-primary/70 cursor-pointer hover:text-primary">Privacy Policy</span>
            </p>
          </form>
        </div>

        {/* Login link */}
        <p className="text-center mt-8 text-sm text-on-surface-variant">
          Already have an account?{' '}
          <Link to="/login" className="text-primary font-semibold hover:text-primary-container transition-colors">
            Sign In
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
