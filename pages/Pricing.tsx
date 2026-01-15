
import React from 'react';
import { SUBSCRIPTION_PRICE } from '../constants';
import { Link } from 'react-router-dom';

const Pricing: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      
      {/* Header */}
      <div className="text-center mb-20">
        <h1 className="text-5xl font-extrabold text-white mb-6">Invest in Your Growth</h1>
        <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Unlock the tools used by top 1% developers. Simple pricing, maximum value.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        
        {/* Plan Card */}
        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-r from-brand-600 to-accent-600 rounded-[2.5rem] blur-xl opacity-40 group-hover:opacity-60 transition duration-500"></div>
          
          <div className="relative bg-[#0F1629] rounded-[2rem] border border-white/10 p-10 overflow-hidden">
             {/* Shine Effect */}
             <div className="absolute top-0 right-0 -mr-16 -mt-16 w-32 h-32 bg-white/10 rounded-full blur-3xl"></div>
             
             <div className="inline-block bg-gradient-to-r from-accent-600 to-accent-500 text-white text-xs font-bold px-4 py-1.5 rounded-full mb-6 shadow-lg shadow-accent-500/25">
               MOST POPULAR
             </div>
             
             <h2 className="text-3xl font-bold text-white mb-2">Inner Circle Membership</h2>
             <div className="flex items-baseline mb-8">
               <span className="text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">₹{SUBSCRIPTION_PRICE}</span>
               <span className="text-slate-400 ml-2 text-xl">/month</span>
             </div>
             
             <p className="text-slate-300 mb-10 pb-10 border-b border-white/5 text-lg">
               The ultimate toolkit for serious developers. Unlimited access to everything.
             </p>
   
             <ul className="space-y-5 mb-10">
               {[
                 "Unlock all Premium Coding Notes (Python, Java, React)",
                 "50% Discount on Android Source Codes",
                 "Exclusive AI Prompt Engineering Guides",
                 "Priority Support via Email",
                 "Cancel Anytime"
               ].map((item, index) => (
                 <li key={index} className="flex items-start">
                   <div className="flex-shrink-0 w-6 h-6 rounded-full bg-accent-500/20 flex items-center justify-center mr-4">
                      <svg className="w-3.5 h-3.5 text-accent-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                   </div>
                   <span className="text-slate-300 font-medium">{item}</span>
                 </li>
               ))}
             </ul>
   
             <Link 
               to={`/checkout?productId=subscription&title=Inner%20Circle%20Membership&price=${SUBSCRIPTION_PRICE}`}
               className="w-full py-5 bg-white text-brand-900 font-bold rounded-2xl hover:bg-slate-200 transition flex items-center justify-center shadow-lg"
             >
               Subscribe Now
             </Link>
             
             <p className="text-center text-xs text-slate-500 mt-6 flex items-center justify-center">
               <svg className="w-3 h-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
               Manual UPI Verification (QR Code)
             </p>
          </div>
        </div>

        {/* FAQ & Terms */}
        <div className="space-y-12 py-8">
          <div>
            <h3 className="text-3xl font-bold text-white mb-8">Value Proposition</h3>
            <div className="space-y-8">
              <div className="flex">
                <div className="flex-shrink-0 mr-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-900/50 flex items-center justify-center text-brand-400 border border-brand-500/20">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                  </div>
                </div>
                <div>
                   <h4 className="text-xl font-bold text-white mb-2">Expert Knowledge</h4>
                   <p className="text-slate-400 leading-relaxed">
                     Content is curated directly from my experience as a Senior Engineer. No fluff—just practical, job-ready knowledge that I use daily.
                   </p>
                </div>
              </div>
              
              <div className="flex">
                <div className="flex-shrink-0 mr-4">
                   <div className="w-10 h-10 rounded-xl bg-accent-900/50 flex items-center justify-center text-accent-400 border border-accent-500/20">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
                  </div>
                </div>
                <div>
                   <h4 className="text-xl font-bold text-white mb-2">Career Acceleration</h4>
                   <p className="text-slate-400 leading-relaxed">
                     From "Python Cheat Sheets" to "Jetpack Compose" architecture guides, these resources are designed to help you ace interviews and land better clients.
                   </p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-white/5 rounded-2xl p-8 border border-white/5">
             <h4 className="text-white font-bold mb-4">Pricing FAQ</h4>
             <p className="text-sm text-slate-400 mb-2"><strong>Q: Can I cancel?</strong><br/>A: Yes, cancel anytime from your dashboard.</p>
             <p className="text-sm text-slate-400"><strong>Q: Do I get future updates?</strong><br/>A: Yes, as long as your subscription is active, you get access to all new notes added.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
