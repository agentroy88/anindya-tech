import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { UserRole } from '../types';
import { Logo } from './Logo';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll effect for navbar
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path: string) => location.pathname === path 
    ? 'text-white font-medium relative after:content-[""] after:absolute after:-bottom-1 after:left-0 after:w-full after:h-0.5 after:bg-accent-500 after:rounded-full shadow-[0_4px_12px_-4px_rgba(251,191,36,0.5)]' 
    : 'text-slate-400 hover:text-white transition-colors duration-300';

  return (
    <div className="min-h-screen flex flex-col bg-[#020617] text-slate-50 font-sans selection:bg-accent-500/30 overflow-x-hidden relative">
      
      {/* Premium Background Effects */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        {/* Subtle Cyber Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_0%,black_40%,transparent_100%)]"></div>
        {/* Ambient Noise Texture */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>
      </div>

      {/* Navbar with Glassmorphism */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled ? 'bg-[#020617]/90 backdrop-blur-xl border-b border-white/5 shadow-2xl shadow-black/60 py-2' : 'bg-transparent border-transparent py-4'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Brand */}
            <Link to="/" className="flex items-center space-x-3 group relative z-50">
              <div className="transform group-hover:rotate-6 transition-transform duration-500 ease-out">
                <Logo className="w-10 h-10 drop-shadow-[0_0_15px_rgba(139,92,246,0.6)]" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold tracking-tight text-white leading-none group-hover:text-accent-400 transition">
                  Anindya Tech
                </span>
                <span className="text-[10px] tracking-[0.2em] uppercase text-accent-500 font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300 -mt-1">
                  Innovations
                </span>
              </div>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-1 items-center bg-white/5 p-1.5 rounded-full border border-white/5 backdrop-blur-md">
              <Link to="/" className={`px-5 py-2 rounded-full text-sm ${location.pathname === '/' ? 'bg-white/10 text-white shadow-inner font-medium' : 'text-slate-400 hover:text-white'}`}>Home</Link>
              <Link to="/resources" className={`px-5 py-2 rounded-full text-sm ${location.pathname === '/resources' ? 'bg-white/10 text-white shadow-inner font-medium' : 'text-slate-400 hover:text-white'}`}>Resources</Link>
              <Link to="/store" className={`px-5 py-2 rounded-full text-sm ${location.pathname === '/store' ? 'bg-white/10 text-white shadow-inner font-medium' : 'text-slate-400 hover:text-white'}`}>Store</Link>
              <Link to="/services" className={`px-5 py-2 rounded-full text-sm ${location.pathname === '/services' ? 'bg-white/10 text-white shadow-inner font-medium' : 'text-slate-400 hover:text-white'}`}>Services</Link>
            </div>

            {/* Auth Actions */}
            <div className="hidden md:flex items-center space-x-4">
               {user ? (
                <div className="flex items-center space-x-4">
                  <Link to="/dashboard" className="px-5 py-2.5 bg-brand-600/20 text-brand-300 border border-brand-500/30 rounded-full text-sm font-semibold hover:bg-brand-600 hover:text-white transition-all">
                    Dashboard
                  </Link>
                  <button onClick={logout} className="text-slate-400 hover:text-white text-sm font-medium">Logout</button>
                </div>
              ) : (
                <div className="flex items-center space-x-4">
                   <Link to="/login" className="text-slate-300 hover:text-white font-medium text-sm transition">Log In</Link>
                   <Link to="/pricing" className="group px-6 py-2.5 bg-gradient-to-r from-accent-600 to-accent-500 text-white rounded-full text-sm font-bold hover:shadow-[0_0_20px_rgba(245,158,11,0.4)] transition-all transform hover:scale-105">
                     Get Premium
                   </Link>
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-slate-300 hover:text-white p-2">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  {mobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#020617]/95 backdrop-blur-xl border-b border-white/10 absolute w-full z-50">
            <div className="px-4 pt-2 pb-6 space-y-2">
              <Link to="/" className="block px-3 py-3 rounded-xl text-base font-medium text-slate-300 hover:text-white hover:bg-white/5">Home</Link>
              <Link to="/resources" className="block px-3 py-3 rounded-xl text-base font-medium text-slate-300 hover:text-white hover:bg-white/5">Resources</Link>
              <Link to="/store" className="block px-3 py-3 rounded-xl text-base font-medium text-slate-300 hover:text-white hover:bg-white/5">Store</Link>
              <Link to="/services" className="block px-3 py-3 rounded-xl text-base font-medium text-slate-300 hover:text-white hover:bg-white/5">Services</Link>
              <Link to="/contact" className="block px-3 py-3 rounded-xl text-base font-medium text-slate-300 hover:text-white hover:bg-white/5">Contact</Link>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content with padding for fixed navbar */}
      <main className="flex-grow pt-24 relative z-10">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-[#000000] border-t border-white/5 py-16 relative overflow-hidden z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="col-span-1 md:col-span-2 space-y-6">
              <div className="flex items-center space-x-3">
                <Logo className="w-8 h-8 opacity-90" />
                <h3 className="text-xl font-bold text-white tracking-wide">Anindya Tech</h3>
              </div>
              <p className="text-slate-400 max-w-sm text-sm leading-relaxed">
                Empowering developers and creators with premium digital resources, source codes, and AI solutions. Built by Anindya Kumar Aich.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-6 tracking-wide text-xs uppercase text-accent-500">Platform</h4>
              <ul className="space-y-3 text-slate-400 text-sm">
                <li><Link to="/resources" className="hover:text-accent-400 transition">Coding Notes</Link></li>
                <li><Link to="/store" className="hover:text-accent-400 transition">Digital Store</Link></li>
                <li><Link to="/services" className="hover:text-accent-400 transition">Services</Link></li>
                <li><Link to="/pricing" className="hover:text-accent-400 transition">Pricing Plans</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-6 tracking-wide text-xs uppercase text-accent-500">Legal & Support</h4>
              <ul className="space-y-3 text-slate-400 text-sm">
                <li><Link to="/privacy" className="hover:text-accent-400 transition">Privacy Policy</Link></li>
                <li><Link to="/terms" className="hover:text-accent-400 transition">Terms & Conditions</Link></li>
                <li><Link to="/refunds" className="hover:text-accent-400 transition">Refund Policy</Link></li>
                <li><Link to="/contact" className="hover:text-accent-400 transition">Contact Us</Link></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-slate-600 text-sm">
            <span>&copy; {new Date().getFullYear()} Anindya Tech. All rights reserved.</span>
            <span className="mt-2 md:mt-0 flex items-center">
              Designed for Excellence.
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;