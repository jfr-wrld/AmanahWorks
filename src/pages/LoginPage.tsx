import { useState } from 'react';
import { motion } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, ArrowRight, ShieldCheck, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login, isLoading, authError, clearError } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();
    const success = await login(email, password);
    if (success) {
      navigate('/dashboard');
    }
  };

  return (
    <div className="relative min-h-[calc(100vh-64px)] flex items-center justify-center px-6 py-20">
      {/* Background */}
      <div className="absolute top-1/4 -left-32 w-[400px] h-[400px] bg-primary/4 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-[400px] h-[400px] bg-primary-container/4 rounded-full blur-[140px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md relative z-10"
      >
        {/* Header */}
        <div className="text-center mb-10">
          <div className="w-14 h-14 mx-auto mb-6 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center">
            <ShieldCheck className="w-7 h-7 text-primary" />
          </div>
          <h1 className="text-3xl font-black tracking-tight mb-2">Welcome Back</h1>
          <p className="text-on-surface-variant text-sm">
            Sign in to your AmanahWorks account
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-surface-low border border-outline-variant/15 rounded-2xl p-8 card-hover">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Error */}
            {authError && (
              <motion.div
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-error/10 border border-error/20 rounded-xl p-4 text-sm text-error"
              >
                {authError}
              </motion.div>
            )}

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
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="name@email.com"
                  required
                  className="w-full bg-surface-lowest text-on-surface rounded-xl border border-outline-variant/20 focus:border-primary/50 focus:ring-2 focus:ring-primary/10 py-3.5 pl-11 pr-5 text-sm transition-all placeholder:text-on-surface-variant/30 outline-none"
                />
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
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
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

            {/* Forgot password */}
            <div className="flex justify-end">
              <button type="button" className="text-xs text-primary hover:text-primary-container transition-colors font-medium">
                Forgot password?
              </button>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading || !email || !password}
              className="w-full py-3.5 rounded-xl btn-primary-gradient text-on-primary font-bold text-sm btn-glow transition-all hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:shadow-none flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Signing in...
                </>
              ) : (
                <>
                  Sign In
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full h-px bg-outline-variant/15" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-surface-low px-4 text-xs text-on-surface-variant/50 uppercase tracking-widest font-bold">
                or
              </span>
            </div>
          </div>

          {/* Demo login */}
          <button
            onClick={async () => {
              setEmail('demo@amanahworks.io');
              setPassword('demo123');
              const success = await login('demo@amanahworks.io', 'demo123');
              if (success) navigate('/dashboard');
            }}
            disabled={isLoading}
            className="w-full py-3 rounded-xl bg-surface-container border border-outline-variant/20 text-on-surface-variant font-medium text-sm hover:bg-surface-high hover:border-primary/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            🚀 Try Demo Account
          </button>
        </div>

        {/* Register link */}
        <p className="text-center mt-8 text-sm text-on-surface-variant">
          Don't have an account?{' '}
          <Link to="/register" className="text-primary font-semibold hover:text-primary-container transition-colors">
            Sign Up
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
