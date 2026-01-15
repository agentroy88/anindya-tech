import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="space-y-32 pb-24">
      
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
        {/* Premium Background Elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-600/10 rounded-full blur-[150px] -z-10 animate-pulse-slow"></div>
        <div className="absolute top-0 right-10 w-[500px] h-[500px] bg-accent-500/5 rounded-full blur-[120px] -z-10"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          
          {/* Status Badge */}
          <div className="inline-flex items-center space-x-3 mb-10 px-6 py-2.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-xl shadow-lg hover:bg-white/10 transition cursor-default group">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent-500"></span>
            </span>
            <span className="text-slate-300 text-sm font-semibold tracking-wide uppercase group-hover:text-accent-200 transition">Open for Commissions</span>
          </div>
          
          {/* Main Headline with Fixed Spacing */}
          <h1 className="text-6xl sm:text-7xl lg:text-9xl font-black text-white tracking-tighter mb-10 leading-[0.9] flex flex-col items-center justify-center drop-shadow-2xl">
            <div className="flex flex-wrap justify-center gap-x-4 md:gap-x-8">
              <span>Code.</span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 via-accent-400 to-brand-400 animate-gradient-x pb-4">Create.</span>
              <span>Conquer.</span>
            </div>
          </h1>
          
          <p className="mt-6 text-xl sm:text-2xl text-slate-400 max-w-3xl mx-auto mb-14 font-normal leading-relaxed">
            The premium destination for <span className="text-white border-b-2 border-brand-500/50 pb-0.5">Production-Ready Code</span>, 
            <span className="text-white border-b-2 border-accent-500/50 pb-0.5 mx-2">AI Architectures</span>, and 
            <span className="text-white border-b-2 border-brand-500/50 pb-0.5 ml-2">Elite Engineering Notes</span>.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-6">
             <Link to="/store" className="group relative px-10 py-4 bg-white text-slate-900 rounded-full font-bold text-lg overflow-hidden transition-all transform hover:-translate-y-1 hover:shadow-[0_0_40px_rgba(251,191,36,0.3)]">
               <span className="relative z-10 group-hover:text-brand-900 transition-colors">Explore Store</span>
               <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-accent-200 to-white opacity-0 group-hover:opacity-100 transition-opacity"></div>
             </Link>
             <Link to="/services" className="px-10 py-4 bg-white/5 border border-white/10 text-white rounded-full font-bold text-lg hover:bg-white/10 hover:border-accent-500/30 backdrop-blur-md transition-all">
               View Services
             </Link>
          </div>
        </div>
      </section>

      {/* Stats/Bio Snippet */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-gradient-to-r from-transparent via-white/10 to-transparent p-px rounded-3xl overflow-hidden shadow-2xl">
           <div className="bg-[#020617] p-10 text-center hover:bg-[#0f172a] transition-colors duration-500">
             <div className="text-5xl font-black text-white mb-3">5+</div>
             <div className="text-brand-400 font-bold uppercase tracking-widest text-xs mb-1">Years Experience</div>
             <div className="text-slate-500 text-sm">Full Stack Architecture</div>
           </div>
           <div className="bg-[#020617] p-10 text-center hover:bg-[#0f172a] transition-colors duration-500">
             <div className="text-5xl font-black text-white mb-3">50+</div>
             <div className="text-accent-400 font-bold uppercase tracking-widest text-xs mb-1">Projects Shipped</div>
             <div className="text-slate-500 text-sm">Enterprise & Startups</div>
           </div>
           <div className="bg-[#020617] p-10 text-center hover:bg-[#0f172a] transition-colors duration-500">
             <div className="text-5xl font-black text-white mb-3">1k+</div>
             <div className="text-brand-400 font-bold uppercase tracking-widest text-xs mb-1">Mentees</div>
             <div className="text-slate-500 text-sm">Upskilled Globally</div>
           </div>
        </div>
      </section>

      {/* Offering Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">Curated Excellence</h2>
            <p className="text-slate-400 text-lg max-w-md">Tools and services designed for high-performance individuals who value quality.</p>
          </div>
          <Link to="/resources" className="hidden md:flex items-center text-accent-400 font-semibold hover:text-accent-300 transition">
            View All Resources <span className="ml-2">→</span>
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="group bg-[#0A0F1C] p-10 rounded-[2rem] border border-white/5 hover:border-brand-500/40 transition-all duration-500 flex flex-col relative overflow-hidden hover:shadow-[0_0_60px_-15px_rgba(139,92,246,0.3)]">
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-600/10 rounded-full blur-3xl group-hover:bg-brand-600/20 transition-all duration-500 -mr-16 -mt-16"></div>
            
            <div className="w-14 h-14 bg-brand-500/10 rounded-2xl flex items-center justify-center text-brand-400 mb-8 border border-brand-500/10 group-hover:scale-110 transition-transform duration-500">
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>
            </div>
            <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-brand-300 transition-colors">Premium Notes</h3>
            <p className="text-slate-400 mb-8 leading-relaxed flex-grow text-sm">
              Concise, architecturally sound notes on Python, SQL, and React. Don't just learn syntax, learn engineering patterns.
            </p>
            <div className="mt-auto">
               <span className="text-white font-bold border-b border-white/20 pb-1 group-hover:border-brand-400 transition-all">Start Learning</span>
            </div>
          </div>

          {/* Card 2 */}
          <div className="group bg-[#0A0F1C] p-10 rounded-[2rem] border border-white/5 hover:border-accent-500/40 transition-all duration-500 flex flex-col relative overflow-hidden hover:shadow-[0_0_60px_-15px_rgba(245,158,11,0.3)]">
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent-600/10 rounded-full blur-3xl group-hover:bg-accent-600/20 transition-all duration-500 -mr-16 -mt-16"></div>
            
            <div className="w-14 h-14 bg-accent-500/10 rounded-2xl flex items-center justify-center text-accent-400 mb-8 border border-accent-500/10 group-hover:scale-110 transition-transform duration-500">
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
            </div>
            <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-accent-300 transition-colors">Source Code</h3>
            <p className="text-slate-400 mb-8 leading-relaxed flex-grow text-sm">
              Skip the boilerplate. Get full, production-ready Android & Web templates used by successful startups.
            </p>
            <div className="mt-auto">
               <span className="text-white font-bold border-b border-white/20 pb-1 group-hover:border-accent-400 transition-all">View Templates</span>
            </div>
          </div>

          {/* Card 3 */}
          <div className="group bg-[#0A0F1C] p-10 rounded-[2rem] border border-white/5 hover:border-purple-500/40 transition-all duration-500 flex flex-col relative overflow-hidden hover:shadow-[0_0_60px_-15px_rgba(168,85,247,0.3)]">
            <div className="absolute top-0 right-0 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl group-hover:bg-purple-600/20 transition-all duration-500 -mr-16 -mt-16"></div>
            
            <div className="w-14 h-14 bg-purple-500/10 rounded-2xl flex items-center justify-center text-purple-400 mb-8 border border-purple-500/10 group-hover:scale-110 transition-transform duration-500">
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M17.636 19.364l-.707-.707M12 21v-1M4.364 19.364l.707-.707M3 12h1m1.636-6.364l.707.707" /></svg>
            </div>
            <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-purple-300 transition-colors">AI Mastery</h3>
            <p className="text-slate-400 mb-8 leading-relaxed flex-grow text-sm">
              Unlock the power of LLMs with my curated prompt bundles. Optimized for both coding and content creation.
            </p>
            <div className="mt-auto">
               <span className="text-white font-bold border-b border-white/20 pb-1 group-hover:border-purple-400 transition-all">Get Bundles</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-[2.5rem] p-12 md:p-24 text-center overflow-hidden border border-white/10 bg-[#0B1121]">
          {/* Decorative Glows */}
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-brand-900/40 to-[#020617] z-0"></div>
          <div className="absolute -top-1/2 -left-1/4 w-[800px] h-[800px] bg-brand-600/10 rounded-full blur-[100px] animate-pulse-slow"></div>
          
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">Ready to Level Up?</h2>
            <p className="text-slate-300 max-w-2xl mx-auto mb-10 text-xl font-light">
              Join the Inner Circle today. Get instant access to premium resources and start building your future.
            </p>
            <Link to="/pricing" className="inline-block px-12 py-5 bg-white text-brand-900 font-bold text-lg rounded-full hover:bg-slate-100 transition shadow-xl shadow-brand-900/20 transform hover:-translate-y-1">
              Check Membership Plans
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;