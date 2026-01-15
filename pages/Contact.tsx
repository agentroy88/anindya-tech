import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-white mb-4">Contact Us</h1>
        <p className="text-slate-400">Have a question or want to work together? Drop us a message.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Contact Info */}
        <div className="md:col-span-1 space-y-6">
          <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
            <h3 className="text-white font-bold mb-4">Business Info</h3>
            <div className="space-y-4 text-sm text-slate-400">
              <div>
                <p className="text-slate-500 text-xs uppercase font-bold">Brand Name</p>
                <p className="text-white">Anindya Tech</p>
              </div>
              <div>
                <p className="text-slate-500 text-xs uppercase font-bold">Owner</p>
                <p className="text-white">Anindya Kumar Aich</p>
              </div>
              <div>
                <p className="text-slate-500 text-xs uppercase font-bold">Country</p>
                <p className="text-white">India</p>
              </div>
              <div>
                <p className="text-slate-500 text-xs uppercase font-bold">Email</p>
                <a href="mailto:a.kumaraich@gmail.com" className="text-brand-400 hover:text-brand-300">
                  a.kumaraich@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="md:col-span-2">
          <div className="bg-slate-800 border border-slate-700 rounded-2xl p-8">
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center text-green-500 mx-auto mb-4">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Message Sent!</h3>
                <p className="text-slate-400">Thanks for reaching out. I'll get back to you soon.</p>
                <button onClick={() => setSubmitted(false)} className="mt-6 text-brand-400 hover:text-brand-300">Send another</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                   <div>
                     <label className="block text-sm font-medium text-slate-400 mb-1">Name</label>
                     <input 
                       required
                       type="text" 
                       className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-brand-500 focus:outline-none"
                       value={formData.name}
                       onChange={e => setFormData({...formData, name: e.target.value})}
                     />
                   </div>
                   <div>
                     <label className="block text-sm font-medium text-slate-400 mb-1">Email</label>
                     <input 
                       required
                       type="email" 
                       className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-brand-500 focus:outline-none"
                       value={formData.email}
                       onChange={e => setFormData({...formData, email: e.target.value})}
                     />
                   </div>
                 </div>

                 <div>
                   <label className="block text-sm font-medium text-slate-400 mb-1">Message</label>
                   <textarea 
                     required
                     rows={5}
                     className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-brand-500 focus:outline-none"
                     placeholder="How can I help you?"
                     value={formData.message}
                     onChange={e => setFormData({...formData, message: e.target.value})}
                   ></textarea>
                 </div>

                 <button type="submit" className="w-full bg-brand-600 hover:bg-brand-500 text-white font-bold py-3 rounded-lg transition">
                   Send Message
                 </button>
              </form>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Contact;