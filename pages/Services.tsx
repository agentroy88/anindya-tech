import React, { useState } from 'react';

const Services: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'APP' | 'AI' | 'WRITING'>('APP');
  const [formData, setFormData] = useState({ name: '', email: '', details: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-white mb-4">Collaborate with Anindya</h1>
        <p className="text-slate-400 text-lg">Bespoke software and creative solutions tailored to your vision.</p>
      </div>

      {/* Tabs */}
      <div className="flex justify-center mb-12">
        <div className="bg-white/5 p-1.5 rounded-2xl inline-flex flex-wrap justify-center border border-white/5 backdrop-blur-sm">
          <button
            onClick={() => setActiveTab('APP')}
            className={`px-8 py-3 rounded-xl text-sm font-bold transition-all ${activeTab === 'APP' ? 'bg-brand-600 text-white shadow-lg shadow-brand-900/40' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
          >
            Android Dev
          </button>
          <button
            onClick={() => setActiveTab('AI')}
            className={`px-8 py-3 rounded-xl text-sm font-bold transition-all ${activeTab === 'AI' ? 'bg-accent-600 text-white shadow-lg shadow-accent-900/40' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
          >
            AI Engineering
          </button>
          <button
            onClick={() => setActiveTab('WRITING')}
            className={`px-8 py-3 rounded-xl text-sm font-bold transition-all ${activeTab === 'WRITING' ? 'bg-rose-600 text-white shadow-lg shadow-rose-900/40' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
          >
            Story/Poetry
          </button>
        </div>
      </div>

      <div className="bg-[#0F1629] border border-white/5 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
        {/* Decorative Background */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-600/5 rounded-full blur-3xl -z-0 pointer-events-none"></div>
        
        {submitted ? (
          <div className="text-center py-16 relative z-10">
            <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center text-green-500 mx-auto mb-6 border border-green-500/20">
              <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">Request Received</h3>
            <p className="text-slate-400 text-lg mb-8">I've got your details. Expect a reply at <span className="text-white">{formData.email}</span> within 24 hours.</p>
            <button onClick={() => setSubmitted(false)} className="text-brand-400 hover:text-brand-300 font-semibold border-b border-brand-500/30 hover:border-brand-500 transition">Start New Request</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
             <div>
               <h3 className="text-2xl font-bold text-white mb-3">
                 {activeTab === 'APP' && 'Android App Development'}
                 {activeTab === 'AI' && 'AI Prompt Engineering'}
                 {activeTab === 'WRITING' && 'Custom Story & Poetry'}
               </h3>
               <p className="text-slate-400 leading-relaxed border-l-2 border-brand-500 pl-4">
                 {activeTab === 'APP' && 'Get a high-performance, native Android application built with Kotlin and Jetpack Compose. Ideal for startups and scalable businesses.'}
                 {activeTab === 'AI' && 'Optimization of LLM prompts for your specific use case. Improve accuracy and output quality for GPT-4 and Gemini.'}
                 {activeTab === 'WRITING' && 'Commission a unique story or poem based on your specific theme, genre, and characters. Perfect for gifts or publications.'}
               </p>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               <div className="group">
                 <label className="block text-sm font-bold text-slate-400 mb-2 uppercase tracking-wider">Your Name</label>
                 <input 
                   required
                   type="text" 
                   className="w-full bg-[#0B1121] border border-white/10 rounded-xl px-5 py-4 text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent focus:outline-none transition"
                   placeholder="John Doe"
                   value={formData.name}
                   onChange={e => setFormData({...formData, name: e.target.value})}
                 />
               </div>
               <div className="group">
                 <label className="block text-sm font-bold text-slate-400 mb-2 uppercase tracking-wider">Email Address</label>
                 <input 
                   required
                   type="email" 
                   className="w-full bg-[#0B1121] border border-white/10 rounded-xl px-5 py-4 text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent focus:outline-none transition"
                   placeholder="john@example.com"
                   value={formData.email}
                   onChange={e => setFormData({...formData, email: e.target.value})}
                 />
               </div>
             </div>

             <div>
               <label className="block text-sm font-bold text-slate-400 mb-2 uppercase tracking-wider">
                 Project Details
               </label>
               <textarea 
                 required
                 rows={6}
                 className="w-full bg-[#0B1121] border border-white/10 rounded-xl px-5 py-4 text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent focus:outline-none transition"
                 placeholder="Tell me about your vision, timeline, and core requirements..."
                 value={formData.details}
                 onChange={e => setFormData({...formData, details: e.target.value})}
               ></textarea>
             </div>

             <button type="submit" className="w-full bg-brand-600 hover:bg-brand-500 text-white font-bold py-4 rounded-xl transition shadow-lg shadow-brand-600/25 transform hover:-translate-y-0.5">
               Submit Proposal
             </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Services;