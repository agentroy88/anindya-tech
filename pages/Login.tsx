import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { SUBSCRIPTION_PRICE } from '../constants';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [mode, setMode] = useState<'LOGIN' | 'SUBSCRIBE'>('LOGIN');
  const { login, subscribe, user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    login(email);
    if(mode === 'LOGIN') navigate('/dashboard');
  };

  const handleSubscribe = async () => {
    setLoading(true);
    // If not logged in, log in first (mock)
    if (!user) login(email);
    
    // Simulate payment
    await subscribe();
    setLoading(false);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-slate-800 p-8 rounded-2xl border border-slate-700 shadow-2xl">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-white">
            {mode === 'LOGIN' ? 'Sign in to your account' : 'Join Premium Plan'}
          </h2>
          {mode === 'SUBSCRIBE' && (
             <p className="mt-2 text-center text-sm text-slate-400">
               Unlock all resources for just <span className="text-white font-bold">₹{SUBSCRIPTION_PRICE}/month</span>
             </p>
          )}
        </div>
        
        <form className="mt-8 space-y-6" onSubmit={mode === 'LOGIN' ? handleLogin : (e) => { e.preventDefault(); handleSubscribe(); }}>
          <div className="rounded-md shadow-sm -space-y-px">
            <div>
              <label htmlFor="email-address" className="sr-only">Email address</label>
              <input
                id="email-address"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="appearance-none rounded-lg relative block w-full px-3 py-3 border border-slate-600 placeholder-slate-500 text-slate-900 focus:outline-none focus:ring-brand-500 focus:border-brand-500 focus:z-10 sm:text-sm"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={loading}
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-brand-600 hover:bg-brand-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-500 disabled:opacity-50"
            >
              {loading ? 'Processing Payment...' : (mode === 'LOGIN' ? 'Sign In' : `Pay ₹${SUBSCRIPTION_PRICE} & Join`)}
            </button>
          </div>
        </form>
        
        <div className="text-center mt-4">
           <button 
             onClick={() => setMode(mode === 'LOGIN' ? 'SUBSCRIBE' : 'LOGIN')}
             className="text-sm text-brand-400 hover:text-brand-300"
           >
             {mode === 'LOGIN' ? "Don't have an account? Subscribe" : "Already a member? Sign In"}
           </button>
        </div>
        
        {mode === 'SUBSCRIBE' && (
           <div className="mt-4 text-xs text-center text-slate-500">
             <p>Secured by Razorpay. UPI, Cards & Netbanking accepted.</p>
           </div>
        )}
      </div>
    </div>
  );
};

export default Login;