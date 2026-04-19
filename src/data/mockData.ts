// ──────────────────────────────────────────────
// Mock Freelancers
// ──────────────────────────────────────────────

export interface Freelancer {
  id: string;
  name: string;
  role: string;
  walletAddress: string;
  avatar: string;
  skills: string[];
  rating: number;
  jobsCompleted: number;
}

export const mockFreelancers: Freelancer[] = [
  {
    id: 'f1',
    name: 'Alex Rivera',
    role: 'UI/UX Designer',
    walletAddress: '0xB4e1...5D7F',
    avatar: 'AR',
    skills: ['UI/UX', 'Figma', 'Web Design'],
    rating: 4.9,
    jobsCompleted: 34,
  },
  {
    id: 'f2',
    name: 'Sarah Chen',
    role: 'Frontend Developer',
    walletAddress: '0x9C2f...3E1A',
    avatar: 'SC',
    skills: ['React', 'TypeScript', 'Tailwind'],
    rating: 4.8,
    jobsCompleted: 52,
  },
  {
    id: 'f3',
    name: 'Omar Hassan',
    role: 'Smart Contract Dev',
    walletAddress: '0xA1d3...7B4C',
    avatar: 'OH',
    skills: ['Solidity', 'Hardhat', 'EVM'],
    rating: 5.0,
    jobsCompleted: 28,
  },
  {
    id: 'f4',
    name: 'Maya Patel',
    role: 'Full Stack Developer',
    walletAddress: '0xF5a8...2D9E',
    avatar: 'MP',
    skills: ['Node.js', 'React', 'MongoDB'],
    rating: 4.7,
    jobsCompleted: 41,
  },
  {
    id: 'f5',
    name: 'Dani Kross',
    role: 'Brand Designer',
    walletAddress: '0xC7b2...8F3A',
    avatar: 'DK',
    skills: ['Branding', 'Illustration', 'Motion'],
    rating: 4.9,
    jobsCompleted: 19,
  },
  {
    id: 'f6',
    name: 'Liam Yusof',
    role: 'Backend Engineer',
    walletAddress: '0xE3d4...1C6B',
    avatar: 'LY',
    skills: ['Rust', 'Go', 'APIs'],
    rating: 4.8,
    jobsCompleted: 37,
  },
];

// ──────────────────────────────────────────────
// Mock Available Jobs (for freelancers to browse)
// ──────────────────────────────────────────────

export type MockJobStatus = 'open' | 'funded' | 'in_progress' | 'proof_submitted' | 'released';

export interface MockJob {
  id: string;
  title: string;
  description: string;
  budget: string;
  clientAddress: string;
  freelancerAddress?: string;
  status: MockJobStatus;
  createdAt: string;
  skills: string[];
}

export const mockAvailableJobs: MockJob[] = [
  {
    id: 'j1',
    title: 'Design Landing Page',
    description: 'Create a modern landing page for a DeFi protocol with dark mode and animations.',
    budget: '0.5',
    clientAddress: '0x7F3a...9A2C',
    status: 'open',
    createdAt: '2 hours ago',
    skills: ['UI/UX', 'Figma'],
  },
  {
    id: 'j2',
    title: 'Build NFT Minting dApp',
    description: 'Develop a frontend for minting NFTs on Ethereum with wallet integration.',
    budget: '1.2',
    clientAddress: '0xD8c5...4F2B',
    status: 'funded',
    createdAt: '5 hours ago',
    skills: ['React', 'Solidity'],
  },
  {
    id: 'j3',
    title: 'Smart Contract Audit',
    description: 'Review and audit a Solidity escrow contract for potential vulnerabilities.',
    budget: '2.0',
    clientAddress: '0x3A1e...6D8C',
    status: 'open',
    createdAt: '1 day ago',
    skills: ['Solidity', 'Security'],
  },
  {
    id: 'j4',
    title: 'API Integration',
    description: 'Connect a React frontend with a Node.js backend and third-party payment API.',
    budget: '0.8',
    clientAddress: '0xB9f7...2E5A',
    status: 'open',
    createdAt: '3 hours ago',
    skills: ['Node.js', 'React'],
  },
  {
    id: 'j5',
    title: 'Brand Identity Package',
    description: 'Design logo, color palette, and typography guide for a Web3 startup.',
    budget: '0.6',
    clientAddress: '0x5C2d...8A1F',
    status: 'funded',
    createdAt: '6 hours ago',
    skills: ['Branding', 'Illustration'],
  },
];

// ──────────────────────────────────────────────
// Mock "My Jobs" for each role
// ──────────────────────────────────────────────

export const mockClientJobs: MockJob[] = [
  {
    id: 'cj1',
    title: 'Design Landing Page',
    description: 'Modern landing page for DeFi protocol.',
    budget: '0.5',
    clientAddress: '0x7F3a...9A2C',
    freelancerAddress: '0xB4e1...5D7F',
    status: 'proof_submitted',
    createdAt: '2 days ago',
    skills: ['UI/UX'],
  },
  {
    id: 'cj2',
    title: 'Build Token Dashboard',
    description: 'Portfolio tracker with real-time prices.',
    budget: '1.0',
    clientAddress: '0x7F3a...9A2C',
    freelancerAddress: '0x9C2f...3E1A',
    status: 'funded',
    createdAt: '1 day ago',
    skills: ['React', 'TypeScript'],
  },
  {
    id: 'cj3',
    title: 'Logo Design',
    description: 'Minimal logo for a DAO platform.',
    budget: '0.3',
    clientAddress: '0x7F3a...9A2C',
    freelancerAddress: '0xC7b2...8F3A',
    status: 'released',
    createdAt: '5 days ago',
    skills: ['Branding'],
  },
];

export const mockFreelancerJobs: MockJob[] = [
  {
    id: 'fj1',
    title: 'Design Landing Page',
    description: 'Modern landing page for DeFi protocol.',
    budget: '0.5',
    clientAddress: '0x7F3a...9A2C',
    freelancerAddress: '0xB4e1...5D7F',
    status: 'proof_submitted',
    createdAt: '2 days ago',
    skills: ['UI/UX'],
  },
  {
    id: 'fj2',
    title: 'NFT Marketplace UI',
    description: 'Frontend for an NFT marketplace.',
    budget: '1.5',
    clientAddress: '0xD8c5...4F2B',
    freelancerAddress: '0xB4e1...5D7F',
    status: 'funded',
    createdAt: '3 days ago',
    skills: ['React', 'Web3'],
  },
  {
    id: 'fj3',
    title: 'Wallet Integration',
    description: 'Add MetaMask and WalletConnect support.',
    budget: '0.4',
    clientAddress: '0x3A1e...6D8C',
    freelancerAddress: '0xB4e1...5D7F',
    status: 'released',
    createdAt: '1 week ago',
    skills: ['TypeScript'],
  },
];
