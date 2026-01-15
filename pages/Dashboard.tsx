import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Link, Navigate } from 'react-router-dom';
import { MOCK_PRODUCTS, SUBSCRIPTION_PRICE } from '../constants';

const Dashboard: React.FC = () => {
  const { user, isAuthenticated, logout } = useAuth();

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" />;
  }

  const purchasedItems = MOCK_PRODUCTS.filter(p => user.purchasedProducts.includes(p.id));

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop";
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Wireframe Area: Sidebar / User Profile */}
        <div className="lg:col-span-1">
          <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 sticky top-24">
            <div className="flex flex-col items-center text-center mb-6">
              <div className="w-20 h-20 bg-brand-600 rounded-full flex items-center justify-center text-3xl font-bold text-white mb-4 shadow-lg">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <h2 className="text-xl font-bold text-white">{user.name}</h2>
              <p className="text-slate-400 text-sm break-all">{user.email}</p>
            </div>
            
            <div className="space-y-2 mb-6">
               <div className="bg-slate-900 p-3 rounded-lg flex justify-between items-center">
                 <span className="text-slate-400 text-xs uppercase font-bold">Plan</span>
                 {user.isPremium ? (
                  <span className="text-green-400 text-xs font-bold flex items-center">
                    <span className="w-2 h-2 bg-green-400 rounded-full mr-1"></span>
                    PREMIUM
                  </span>
                 ) : (
                  <span className="text-slate-500 text-xs font-bold">FREE TIER</span>
                 )}
               </div>
               <div className="bg-slate-900 p-3 rounded-lg flex justify-between items-center">
                 <span className="text-slate-400 text-xs uppercase font-bold">Joined</span>
                 <span className="text-white text-xs">Oct 2023</span>
               </div>
            </div>

            <nav className="space-y-2">
              <Link to="/resources" className="block px-4 py-2 rounded-lg text-slate-300 hover:bg-slate-700 hover:text-white transition text-sm">
                Browse Resources
              </Link>
              <Link to="/store" className="block px-4 py-2 rounded-lg text-slate-300 hover:bg-slate-700 hover:text-white transition text-sm">
                Digital Store
              </Link>
              <Link to="/services" className="block px-4 py-2 rounded-lg text-slate-300 hover:bg-slate-700 hover:text-white transition text-sm">
                Request Service
              </Link>
              <button onClick={logout} className="w-full text-left px-4 py-2 rounded-lg text-red-400 hover:bg-slate-700 hover:text-red-300 transition text-sm">
                Sign Out
              </button>
            </nav>
          </div>
        </div>

        {/* Wireframe Area: Main Content Grid */}
        <div className="lg:col-span-3 space-y-8">
          
          {/* Welcome & Status Banner */}
          <div className="bg-gradient-to-r from-brand-800 to-slate-800 rounded-2xl p-8 border border-slate-700 relative overflow-hidden">
             <div className="relative z-10">
               <h1 className="text-2xl font-bold text-white mb-2">Welcome back, {user.name.split(' ')[0]}!</h1>
               <p className="text-brand-100 max-w-xl">
                 {user.isPremium 
                   ? "You have full access to the library. Check out the new Python notes added this week."
                   : "Unlock your full potential. Subscribe to get unlimited access to all coding resources."}
               </p>
               {!user.isPremium && (
                 <Link to="/pricing" className="inline-block mt-4 bg-white text-brand-900 px-5 py-2 rounded-lg text-sm font-bold hover:bg-brand-50 transition">
                   Upgrade for ₹{SUBSCRIPTION_PRICE}/mo
                 </Link>
               )}
             </div>
             <div className="absolute right-0 top-0 h-full w-1/3 bg-brand-500/10 skew-x-12 transform translate-x-12"></div>
          </div>

          {/* Grid Row: Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
               <div className="text-slate-400 text-xs font-bold uppercase mb-2">My Library</div>
               <div className="text-3xl font-bold text-white">{purchasedItems.length}</div>
               <div className="text-slate-500 text-sm mt-1">Digital items owned</div>
            </div>
             <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
               <div className="text-slate-400 text-xs font-bold uppercase mb-2">Active Services</div>
               <div className="text-3xl font-bold text-white">0</div>
               <div className="text-slate-500 text-sm mt-1">Pending orders</div>
            </div>
          </div>

          {/* Content Block: Recent Purchases */}
          <div className="bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden">
            <div className="p-6 border-b border-slate-700 flex justify-between items-center">
              <h3 className="text-lg font-bold text-white">My Digital Assets</h3>
              <Link to="/store" className="text-brand-400 text-xs font-bold hover:text-brand-300">GO TO STORE</Link>
            </div>
            
            {purchasedItems.length > 0 ? (
              <div className="divide-y divide-slate-700">
                {purchasedItems.map(item => (
                  <div key={item.id} className="p-4 flex items-center justify-between hover:bg-slate-750 transition">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-slate-700 rounded-lg overflow-hidden">
                        <img 
                          src={item.image} 
                          alt="" 
                          onError={handleImageError}
                          className="w-full h-full object-cover" 
                        />
                      </div>
                      <div>
                        <h4 className="text-white font-medium text-sm">{item.title}</h4>
                        <span className="text-xs text-slate-500 bg-slate-900 px-2 py-0.5 rounded">{item.category}</span>
                      </div>
                    </div>
                    <button className="text-slate-300 hover:text-white bg-slate-700 hover:bg-slate-600 px-3 py-1.5 rounded-md text-xs font-medium transition">
                      Download
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-8 text-center">
                <div className="w-16 h-16 bg-slate-700/50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-500">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
                </div>
                <p className="text-slate-400 text-sm mb-4">You haven't purchased any digital products yet.</p>
                <Link to="/store" className="text-brand-400 text-sm font-semibold hover:text-brand-300">Browse the Store</Link>
              </div>
            )}
          </div>
          
          {/* Content Block: Quick Service */}
          <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 flex flex-col sm:flex-row items-center justify-between gap-4">
             <div>
               <h3 className="text-white font-bold">Need a custom Android App?</h3>
               <p className="text-slate-400 text-sm mt-1">Turn your idea into a reality with professional development.</p>
             </div>
             <Link to="/services" className="bg-accent-600 hover:bg-accent-500 text-white px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition">
               Submit Requirements
             </Link>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Dashboard;