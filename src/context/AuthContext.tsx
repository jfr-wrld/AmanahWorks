import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';

// ──────────────────────────────────────────────
// Types
// ──────────────────────────────────────────────

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  bio: string;
  role: 'client' | 'freelancer';
  avatarUrl: string;
  walletAddress: string;
  skills: string[];
  joinedAt: Date;
  completedJobs: number;
  totalEarned: string;
  rating: number;
}

// ──────────────────────────────────────────────
// Context
// ──────────────────────────────────────────────

interface AuthState {
  user: UserProfile | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  authError: string | null;

  login: (email: string, password: string) => Promise<boolean>;
  register: (data: RegisterData) => Promise<boolean>;
  logout: () => void;
  updateProfile: (data: Partial<UserProfile>) => void;
  clearError: () => void;
}

export interface RegisterData {
  fullName: string;
  email: string;
  password: string;
  role: 'client' | 'freelancer';
}

const AuthContext = createContext<AuthState | null>(null);

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be within AuthProvider');
  return ctx;
}

// ──────────────────────────────────────────────
// Mock data
// ──────────────────────────────────────────────

const MOCK_USERS: Record<string, { password: string; profile: UserProfile }> = {
  'demo@amanahworks.io': {
    password: 'demo123',
    profile: {
      id: 'usr_001',
      fullName: 'Ahmad Rizki',
      email: 'demo@amanahworks.io',
      bio: 'Full-stack developer & blockchain enthusiast. Building the future of trustless work.',
      role: 'freelancer',
      avatarUrl: '',
      walletAddress: '0x7F3a...9A2C',
      skills: ['Solidity', 'React', 'TypeScript', 'Smart Contracts', 'Web3'],
      joinedAt: new Date('2025-08-15'),
      completedJobs: 23,
      totalEarned: '4.85',
      rating: 4.9,
    },
  },
};

// ──────────────────────────────────────────────
// Provider
// ──────────────────────────────────────────────

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const isAuthenticated = !!user;

  const login = useCallback(async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    setAuthError(null);

    // Simulate API call
    await new Promise(r => setTimeout(r, 1200));

    const mockUser = MOCK_USERS[email];
    if (mockUser && mockUser.password === password) {
      setUser(mockUser.profile);
      setIsLoading(false);
      return true;
    }

    // Accept any credentials for demo — create a user on-the-fly
    if (email && password) {
      const newProfile: UserProfile = {
        id: 'usr_' + Math.random().toString(36).slice(2, 6),
        fullName: email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, c => c.toUpperCase()),
        email,
        bio: '',
        role: 'client',
        avatarUrl: '',
        walletAddress: '0x' + Math.random().toString(16).slice(2, 6) + '...' + Math.random().toString(16).slice(2, 6),
        skills: [],
        joinedAt: new Date(),
        completedJobs: 0,
        totalEarned: '0',
        rating: 0,
      };
      setUser(newProfile);
      setIsLoading(false);
      return true;
    }

    setAuthError('Invalid email or password');
    setIsLoading(false);
    return false;
  }, []);

  const register = useCallback(async (data: RegisterData): Promise<boolean> => {
    setIsLoading(true);
    setAuthError(null);

    // Simulate API call
    await new Promise(r => setTimeout(r, 1500));

    if (MOCK_USERS[data.email]) {
      setAuthError('An account with this email already exists');
      setIsLoading(false);
      return false;
    }

    const newProfile: UserProfile = {
      id: 'usr_' + Math.random().toString(36).slice(2, 6),
      fullName: data.fullName,
      email: data.email,
      bio: '',
      role: data.role,
      avatarUrl: '',
      walletAddress: '0x' + Math.random().toString(16).slice(2, 6) + '...' + Math.random().toString(16).slice(2, 6),
      skills: [],
      joinedAt: new Date(),
      completedJobs: 0,
      totalEarned: '0',
      rating: 0,
    };

    setUser(newProfile);
    setIsLoading(false);
    return true;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setAuthError(null);
  }, []);

  const updateProfile = useCallback((data: Partial<UserProfile>) => {
    setUser(prev => prev ? { ...prev, ...data } : null);
  }, []);

  const clearError = useCallback(() => {
    setAuthError(null);
  }, []);

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated,
      isLoading,
      authError,
      login,
      register,
      logout,
      updateProfile,
      clearError,
    }}>
      {children}
    </AuthContext.Provider>
  );
}
