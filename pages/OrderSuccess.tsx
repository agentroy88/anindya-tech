
import React from 'react';
import { Link } from 'react-router-dom';

const OrderSuccess: React.FC = () => {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center bg-[#0F1629] border border-white/10 p-10 rounded-3xl shadow-2xl relative overflow-hidden">
        {/* Confetti effect background (simplified) */}
        <div className="absolute inset-0 bg-gradient-to-b from-green-500/10 to-transparent pointer-events-none"></div>

        <div className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-12 h-12 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
        </div>

        <h1 className="text-3xl font-bold text-white mb-4">Order Placed!</h1>
        <p className="text-slate-400 mb-8 leading-relaxed">
            Thank you for your order. We have received your payment proof. 
            <br/><br/>
            <span className="text-white font-medium">Verification usually takes 1-2 hours.</span> 
            <br/>
            Once verified, you will receive the product/details on your email.
        </p>

        <div className="space-y-4">
            <Link to="/store" className="block w-full bg-white text-slate-900 font-bold py-3 rounded-xl hover:bg-slate-200 transition">
                Continue Shopping
            </Link>
            <Link to="/" className="block w-full text-slate-400 font-medium py-3 rounded-xl hover:text-white transition">
                Back to Home
            </Link>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;
