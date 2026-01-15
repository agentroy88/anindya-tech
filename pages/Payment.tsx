
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Payment: React.FC = () => {
  const navigate = useNavigate();
  const [order, setOrder] = useState<any>(null);

  useEffect(() => {
    const savedOrder = localStorage.getItem('current_order');
    if (!savedOrder) {
      navigate('/store');
      return;
    }
    setOrder(JSON.parse(savedOrder));
  }, [navigate]);

  if (!order) return null;

  return (
    <div className="max-w-2xl mx-auto px-4 py-20 text-center">
      <div className="bg-[#0F1629] border border-white/10 rounded-2xl p-8 shadow-2xl relative overflow-hidden">
        {/* Decorative Top */}
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-brand-500 to-accent-500"></div>

        <h1 className="text-2xl font-bold text-white mb-2">Scan & Pay</h1>
        <p className="text-slate-400 mb-8">
          Total Amount: <span className="text-accent-400 font-bold text-lg">₹{order.amount}</span>
        </p>

        {/* QR Code Container */}
        <div className="bg-white p-4 rounded-xl inline-block mb-8 shadow-[0_0_30px_rgba(255,255,255,0.1)]">
            {/* 
                NOTE TO USER: 
                Please place your 'phonepe-qr.jpg' file inside the 'public/assets' folder.
                If you don't have one, this placeholder will show.
            */}
            <img 
                src="https://upload.wikimedia.org/wikipedia/commons/d/d0/QR_code_for_mobile_English_Wikipedia.svg" 
                alt="PhonePe QR Code" 
                className="w-64 h-64 object-contain"
            />
        </div>

        <div className="text-left bg-slate-800/50 p-6 rounded-xl border border-white/5 mb-8 text-sm space-y-3">
          <p className="text-white font-bold border-b border-white/10 pb-2 mb-2">Instructions:</p>
          <ol className="list-decimal list-inside text-slate-300 space-y-2">
            <li>Open <strong>PhonePe</strong>, GPay, or Paytm.</li>
            <li>Scan the QR Code above.</li>
            <li>Pay exactly <strong>₹{order.amount}</strong>.</li>
            <li>Take a <strong>Screenshot</strong> of the payment success screen.</li>
            <li>Note down the <strong>Transaction ID</strong>.</li>
          </ol>
        </div>

        <button 
          onClick={() => navigate('/upload-proof')}
          className="w-full bg-brand-600 hover:bg-brand-500 text-white font-bold py-4 rounded-xl transition shadow-lg shadow-brand-600/20 animate-pulse"
        >
          I Have Made the Payment
        </button>
      </div>
    </div>
  );
};

export default Payment;
