import { Wallet, Copy, Check, LogOut, ChevronDown, User, LogIn } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { useState, useRef, useEffect } from 'react';

export default function Navbar() {
  const location = useLocation();
  const { walletAddress, walletConnected, connectWallet, disconnectWallet, currentRole, setRole } = useApp();
  const { user, isAuthenticated, logout } = useAuth();
  const [copied, setCopied] = useState(false);
  const [showRoleDropdown, setShowRoleDropdown] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);
  const roleMenuRef = useRef<HTMLDivElement>(null);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'My Jobs', path: '/dashboard' },
    { name: 'Explore', path: '/explore' },
  ];

  const handleCopy = () => {
    navigator.clipboard.writeText(walletAddress || '');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Close dropdowns on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setShowUserMenu(false);
      }
      if (roleMenuRef.current && !roleMenuRef.current.contains(e.target as Node)) {
        setShowRoleDropdown(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const initials = user
    ? user.fullName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : '';

  return (
    <header className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-xl border-b border-outline-variant/10">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-lg bg-primary-container/20 flex items-center justify-center border border-primary/30 group-hover:border-primary/60 transition-colors">
            <span className="text-primary font-black text-sm">A</span>
          </div>
          <span className="font-bold text-lg tracking-tight text-on-surface">
            Amanah<span className="text-primary">Works</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                location.pathname === item.path 
                  ? 'text-primary bg-primary/5' 
                  : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-high/50'
              }`}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {/* Role Switcher (only when wallet connected) */}
          {walletConnected && (
            <div className="relative" ref={roleMenuRef}>
              <button 
                onClick={() => setShowRoleDropdown(!showRoleDropdown)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface-low border border-outline-variant/20 text-xs font-bold uppercase tracking-wider text-on-surface-variant hover:border-primary/30 transition-all"
              >
                {currentRole === 'client' ? '👤 Client' : '💻 Freelancer'}
                <ChevronDown className="w-3 h-3" />
              </button>
              {showRoleDropdown && (
                <div className="absolute right-0 top-full mt-2 bg-surface-low border border-outline-variant/20 rounded-lg overflow-hidden shadow-xl min-w-[140px]">
                  <button 
                    onClick={() => { setRole('client'); setShowRoleDropdown(false); }}
                    className={`w-full px-4 py-2.5 text-left text-sm font-medium transition-colors ${currentRole === 'client' ? 'text-primary bg-primary/5' : 'text-on-surface-variant hover:bg-surface-high'}`}
                  >
                    👤 Client
                  </button>
                  <button 
                    onClick={() => { setRole('freelancer'); setShowRoleDropdown(false); }}
                    className={`w-full px-4 py-2.5 text-left text-sm font-medium transition-colors ${currentRole === 'freelancer' ? 'text-primary bg-primary/5' : 'text-on-surface-variant hover:bg-surface-high'}`}
                  >
                    💻 Freelancer
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Wallet */}
          {walletConnected ? (
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-surface-low border border-outline-variant/20">
                <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
                <span className="text-xs font-mono text-on-surface-variant">{walletAddress}</span>
                <button onClick={handleCopy} className="p-1 rounded hover:bg-surface-high transition-colors">
                  {copied ? <Check className="w-3 h-3 text-success" /> : <Copy className="w-3 h-3 text-on-surface-variant" />}
                </button>
              </div>
            </div>
          ) : isAuthenticated ? (
            <button 
              onClick={connectWallet}
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-surface-low border border-outline-variant/20 text-xs font-medium text-on-surface-variant hover:border-primary/30 hover:text-primary transition-all"
            >
              <Wallet className="w-3.5 h-3.5" />
              Connect Wallet
            </button>
          ) : null}

          {/* Auth Section */}
          {isAuthenticated && user ? (
            <div className="relative" ref={userMenuRef}>
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center gap-2.5 px-2 py-1.5 rounded-xl hover:bg-surface-high/50 transition-all"
              >
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary-container flex items-center justify-center text-xs font-bold text-on-primary">
                  {initials}
                </div>
                <div className="hidden sm:block text-left">
                  <p className="text-xs font-semibold text-on-surface leading-tight">{user.fullName}</p>
                  <p className="text-[10px] text-on-surface-variant/60">{user.role}</p>
                </div>
                <ChevronDown className="w-3 h-3 text-on-surface-variant/50" />
              </button>

              {showUserMenu && (
                <div className="absolute right-0 top-full mt-2 bg-surface-low border border-outline-variant/20 rounded-xl overflow-hidden shadow-2xl min-w-[200px]">
                  {/* User Info Header */}
                  <div className="px-4 py-3 border-b border-outline-variant/10">
                    <p className="text-sm font-semibold text-on-surface">{user.fullName}</p>
                    <p className="text-xs text-on-surface-variant">{user.email}</p>
                  </div>

                  <Link
                    to="/profile"
                    onClick={() => setShowUserMenu(false)}
                    className="w-full px-4 py-2.5 text-left text-sm font-medium text-on-surface-variant hover:bg-surface-high hover:text-on-surface transition-colors flex items-center gap-2.5"
                  >
                    <User className="w-4 h-4" />
                    Profile
                  </Link>

                  <div className="border-t border-outline-variant/10">
                    <button
                      onClick={() => {
                        logout();
                        disconnectWallet();
                        setShowUserMenu(false);
                      }}
                      className="w-full px-4 py-2.5 text-left text-sm font-medium text-error/80 hover:bg-error/5 hover:text-error transition-colors flex items-center gap-2.5"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-on-surface-variant hover:text-on-surface hover:bg-surface-high/50 transition-all"
              >
                <LogIn className="w-4 h-4" />
                Sign In
              </Link>
              <Link
                to="/register"
                className="flex items-center gap-2 px-4 py-2 rounded-lg btn-primary-gradient text-on-primary text-sm font-semibold btn-glow transition-all hover:-translate-y-0.5 active:translate-y-0"
              >
                Get Started
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
