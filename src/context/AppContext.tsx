import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';

// ──────────────────────────────────────────────
// Types
// ──────────────────────────────────────────────

export type JobStatus = 
  | 'idle'           // No job yet
  | 'open'           // Job created, waiting for deposit
  | 'funded'         // Funds deposited
  | 'proof_submitted'// Freelancer submitted proof
  | 'revision'       // Client requested revision
  | 'released'       // Payment released
  | 'refunded';      // Payment refunded

export interface ProofData {
  url: string;
  notes: string;
  timestamp: Date;
}

export interface JobData {
  title: string;
  budget: string;
  clientAddress: string;
  freelancerAddress: string;
  status: JobStatus;
  proof: ProofData | null;
}

export type ModalState = 
  | { type: 'none' }
  | { type: 'loading'; message: string }
  | { type: 'success'; message: string }
  | { type: 'error'; message: string };

export type UserRole = 'client' | 'freelancer';

// ──────────────────────────────────────────────
// Context
// ──────────────────────────────────────────────

interface AppState {
  walletAddress: string | null;
  walletConnected: boolean;
  job: JobData;
  modal: ModalState;
  currentRole: UserRole;

  connectWallet: () => void;
  disconnectWallet: () => void;
  createJob: (title: string, freelancerAddress: string) => void;
  depositFunds: (amount: string) => void;
  submitProof: (url: string, notes: string) => void;
  approveAndRelease: () => void;
  requestRevision: () => void;
  refund: () => void;
  closeModal: () => void;
  setRole: (role: UserRole) => void;
  resetJob: () => void;
}

const AppContext = createContext<AppState | null>(null);

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be within AppProvider');
  return ctx;
}

// ──────────────────────────────────────────────
// Provider
// ──────────────────────────────────────────────

const MOCK_CLIENT_WALLET = '0x7F3a...9A2C';
const MOCK_FREELANCER_WALLET = '0xB4e1...5D7F';

const initialJob: JobData = {
  title: '',
  budget: '',
  clientAddress: '',
  freelancerAddress: '',
  status: 'idle',
  proof: null,
};

export function AppProvider({ children }: { children: ReactNode }) {
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const [walletConnected, setWalletConnected] = useState(false);
  const [job, setJob] = useState<JobData>(initialJob);
  const [modal, setModal] = useState<ModalState>({ type: 'none' });
  const [currentRole, setCurrentRole] = useState<UserRole>('client');

  const simulateTransaction = useCallback((
    loadingMsg: string,
    successMsg: string,
    onSuccess: () => void,
    delay = 2000
  ) => {
    setModal({ type: 'loading', message: loadingMsg });
    setTimeout(() => {
      onSuccess();
      setModal({ type: 'success', message: successMsg });
    }, delay);
  }, []);

  const connectWallet = useCallback(() => {
    simulateTransaction(
      'Connecting wallet...',
      'Wallet connected successfully!',
      () => {
        setWalletAddress(MOCK_CLIENT_WALLET);
        setWalletConnected(true);
      },
      1200
    );
  }, [simulateTransaction]);

  const disconnectWallet = useCallback(() => {
    setWalletAddress(null);
    setWalletConnected(false);
    setJob(initialJob);
  }, []);

  const createJob = useCallback((title: string, freelancerAddress: string) => {
    simulateTransaction(
      'Deploying smart contract...',
      'Job created on-chain!',
      () => {
        setJob(prev => ({
          ...prev,
          title,
          freelancerAddress: freelancerAddress || MOCK_FREELANCER_WALLET,
          clientAddress: MOCK_CLIENT_WALLET,
          status: 'open',
        }));
      }
    );
  }, [simulateTransaction]);

  const depositFunds = useCallback((amount: string) => {
    simulateTransaction(
      'Locking funds in escrow...',
      `${amount} ETH locked successfully!`,
      () => {
        setJob(prev => ({
          ...prev,
          budget: amount,
          status: 'funded',
        }));
      }
    );
  }, [simulateTransaction]);

  const submitProof = useCallback((url: string, notes: string) => {
    simulateTransaction(
      'Submitting proof on-chain...',
      'Proof submitted successfully!',
      () => {
        setJob(prev => ({
          ...prev,
          status: 'proof_submitted',
          proof: { url, notes, timestamp: new Date() },
        }));
      }
    );
  }, [simulateTransaction]);

  const approveAndRelease = useCallback(() => {
    simulateTransaction(
      'Releasing funds from escrow...',
      'Payment released to freelancer!',
      () => {
        setJob(prev => ({ ...prev, status: 'released' }));
      },
      2500
    );
  }, [simulateTransaction]);

  const requestRevision = useCallback(() => {
    simulateTransaction(
      'Processing revision request...',
      'Revision requested. Awaiting freelancer update.',
      () => {
        setJob(prev => ({ ...prev, status: 'revision', proof: null }));
      },
      1500
    );
  }, [simulateTransaction]);

  const refund = useCallback(() => {
    simulateTransaction(
      'Processing refund...',
      'Funds refunded to client wallet.',
      () => {
        setJob(prev => ({ ...prev, status: 'refunded' }));
      },
      2500
    );
  }, [simulateTransaction]);

  const closeModal = useCallback(() => {
    setModal({ type: 'none' });
  }, []);

  const setRole = useCallback((role: UserRole) => {
    setCurrentRole(role);
  }, []);

  const resetJob = useCallback(() => {
    setJob(initialJob);
  }, []);

  return (
    <AppContext.Provider value={{
      walletAddress,
      walletConnected,
      job,
      modal,
      currentRole,
      connectWallet,
      disconnectWallet,
      createJob,
      depositFunds,
      submitProof,
      approveAndRelease,
      requestRevision,
      refund,
      closeModal,
      setRole,
      resetJob,
    }}>
      {children}
    </AppContext.Provider>
  );
}
