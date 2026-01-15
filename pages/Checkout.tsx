
import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';

const Checkout: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  
  const productId = searchParams.get('productId') || '';
  const productTitle = searchParams.get('title') || 'Custom Service';
  const price = searchParams.get('price') || '0';
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    notes: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Save order basics to session/state to pass to next step
    const tempOrder = {
      ...formData,
      productId,
      productTitle,
      amount: price,
      orderId: 'ORD-' + Date.now()
    };
    
    localStorage.setItem('current_order', JSON.stringify(tempOrder));
    navigate('/payment');
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-20">
      <div className="bg-[#0F1629] border border-white/10 rounded-2xl p-8 shadow-2xl">
        <h1 className="text-3xl font-bold text-white mb-2">Checkout</h1>
        <p className="text-slate-400 mb-8">Complete your details to place the order.</p>

        {/* Order Summary */}
        <div className="bg-slate-800/50 p-4 rounded-xl mb-8 border border-white/5 flex justify-between items-center">
          <div>
            <p className="text-slate-400 text-xs uppercase font-bold">Item</p>
            <p className="text-white font-medium">{decodeURIComponent(productTitle)}</p>
          </div>
          <div className="text-right">
             <p className="text-slate-400 text-xs uppercase font-bold">Total</p>
             <p className="text-accent-400 font-bold text-xl">₹{price}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-slate-300 mb-2 font-medium">Full Name</label>
            <input 
              required
              type="text"
              className="w-full bg-[#0B1121] border border-white/10 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-accent-500 focus:outline-none"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-slate-300 mb-2 font-medium">Email Address</label>
              <input 
                required
                type="email"
                className="w-full bg-[#0B1121] border border-white/10 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-accent-500 focus:outline-none"
                placeholder="john@example.com"
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-slate-300 mb-2 font-medium">Phone Number</label>
              <input 
                required
                type="tel"
                className="w-full bg-[#0B1121] border border-white/10 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-accent-500 focus:outline-none"
                placeholder="+91 98765 43210"
                value={formData.phone}
                onChange={e => setFormData({...formData, phone: e.target.value})}
              />
            </div>
          </div>

          <div>
            <label className="block text-slate-300 mb-2 font-medium">Additional Notes (Optional)</label>
            <textarea 
              rows={3}
              className="w-full bg-[#0B1121] border border-white/10 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-accent-500 focus:outline-none"
              placeholder="Any specific instructions..."
              value={formData.notes}
              onChange={e => setFormData({...formData, notes: e.target.value})}
            ></textarea>
          </div>

          <button 
            type="submit" 
            className="w-full bg-accent-600 hover:bg-accent-500 text-white font-bold py-4 rounded-xl transition shadow-lg shadow-accent-600/20 mt-4"
          >
            Proceed to Payment
          </button>
        </form>
      </div>
    </div>
  );
};

export default Checkout;
