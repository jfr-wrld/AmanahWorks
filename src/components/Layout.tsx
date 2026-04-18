import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import TransactionModal from './TransactionModal';
import AnimatedGridBg from './AnimatedGridBg';

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-surface overflow-x-hidden">
      <AnimatedGridBg />
      <Navbar />
      <main className="flex-grow pt-16 relative z-10">
        <Outlet />
      </main>
      <footer className="w-full bg-surface-lowest/90 backdrop-blur-sm py-8 px-6 md:px-12 border-t border-outline-variant/10 relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-lg font-bold tracking-tight">
            Amanah<span className="text-primary">Works</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="text-xs text-on-surface-variant hover:text-primary transition-colors uppercase tracking-wider font-medium">Docs</a>
            <a href="#" className="text-xs text-on-surface-variant hover:text-primary transition-colors uppercase tracking-wider font-medium">GitHub</a>
            <a href="#" className="text-xs text-on-surface-variant hover:text-primary transition-colors uppercase tracking-wider font-medium">Security</a>
          </div>
          <div className="text-xs text-on-surface-variant/60">
            © {new Date().getFullYear()} AmanahWorks · Hackathon MVP
          </div>
        </div>
      </footer>
      <TransactionModal />
    </div>
  );
}
