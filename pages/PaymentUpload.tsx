
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Order } from '../types';

const PaymentUpload: React.FC = () => {
  const navigate = useNavigate();
  const [order, setOrder] = useState<any>(null);
  const [screenshot, setScreenshot] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const savedOrder = localStorage.getItem('current_order');
    if (!savedOrder) {
      navigate('/store');
      return;
    }
    setOrder(JSON.parse(savedOrder));
  }, [navigate]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setScreenshot(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!screenshot || !order) return;

    setLoading(true);

    // Create the final order object
    const finalOrder: Order = {
      id: order.orderId,
      customerName: order.name,
      customerEmail: order.email,
      customerPhone: order.phone,
      productTitle: order.productTitle,
      amount: parseInt(order.amount),
      status: 'PENDING',
      screenshotUrl: screenshot,
      date: new Date().toLocaleDateString(),
      notes: order.notes
    };

    // Save to LocalStorage "Database"
    const existingOrders = JSON.parse(localStorage.getItem('admin_orders') || '[]');
    localStorage.setItem('admin_orders', JSON.stringify([finalOrder, ...existingOrders]));

    // Clear temp order
    localStorage.removeItem('current_order');

    setTimeout(() => {
        setLoading(false);
        navigate('/order-success');
    }, 1500);
  };

  if (!order) return null;

  return (
    <div className="max-w-2xl mx-auto px-4 py-20">
      <div className="bg-[#0F1629] border border-white/10 rounded-2xl p-8 shadow-2xl">
        <h1 className="text-2xl font-bold text-white mb-2">Upload Payment Proof</h1>
        <p className="text-slate-400 mb-8">Please upload the screenshot of your payment to verify the order.</p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="border-2 border-dashed border-white/20 rounded-xl p-10 text-center hover:bg-slate-800/50 transition relative">
            <input 
              type="file" 
              accept="image/*"
              onChange={handleFileChange}
              required
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
            {screenshot ? (
              <div className="relative">
                  <img src={screenshot} alt="Preview" className="max-h-64 mx-auto rounded-lg shadow-lg" />
                  <p className="mt-4 text-green-400 text-sm font-bold">Screenshot Selected (Click to change)</p>
              </div>
            ) : (
              <div className="text-slate-400">
                <svg className="w-12 h-12 mx-auto mb-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                <p className="font-medium">Click to upload screenshot</p>
                <p className="text-xs mt-2">JPG, PNG allowed</p>
              </div>
            )}
          </div>

          <button 
            type="submit" 
            disabled={!screenshot || loading}
            className="w-full bg-green-600 hover:bg-green-500 text-white font-bold py-4 rounded-xl transition shadow-lg shadow-green-600/20 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Verifying...' : 'Submit Order'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default PaymentUpload;
