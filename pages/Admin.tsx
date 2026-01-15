
import React, { useEffect, useState } from 'react';
import { Order, OrderStatus } from '../types';

const Admin: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    // Load orders from simulated DB
    const loadedOrders = JSON.parse(localStorage.getItem('admin_orders') || '[]');
    setOrders(loadedOrders);
  }, []);

  const updateStatus = (orderId: string, newStatus: OrderStatus) => {
    const updatedOrders = orders.map(o => 
      o.id === orderId ? { ...o, status: newStatus } : o
    );
    setOrders(updatedOrders);
    localStorage.setItem('admin_orders', JSON.stringify(updatedOrders));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-white">Admin Dashboard</h1>
        <div className="bg-slate-800 px-4 py-2 rounded-lg border border-slate-700">
            <span className="text-slate-400 text-sm">Total Orders:</span> <span className="text-white font-bold ml-2">{orders.length}</span>
        </div>
      </div>

      {orders.length === 0 ? (
        <div className="text-center py-20 text-slate-500 bg-[#0F1629] rounded-2xl border border-white/5">
            <p>No orders received yet.</p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-white/10">
          <table className="w-full text-left text-sm text-slate-400">
            <thead className="bg-slate-800 text-xs uppercase font-bold text-white">
              <tr>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Product</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Proof</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 bg-[#0B1121]">
              {orders.map((order) => (
                <tr key={order.id} className="hover:bg-slate-800/50">
                  <td className="px-6 py-4">{order.date}</td>
                  <td className="px-6 py-4">
                    <div className="font-medium text-white">{order.customerName}</div>
                    <div className="text-xs">{order.customerEmail}</div>
                    <div className="text-xs">{order.customerPhone}</div>
                  </td>
                  <td className="px-6 py-4 text-white">{order.productTitle}</td>
                  <td className="px-6 py-4 font-bold text-accent-400">₹{order.amount}</td>
                  <td className="px-6 py-4">
                    <button 
                        onClick={() => setSelectedImage(order.screenshotUrl)}
                        className="text-brand-400 hover:text-brand-300 underline"
                    >
                        View Image
                    </button>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-xs font-bold ${
                        order.status === 'PAID' ? 'bg-green-500/20 text-green-400' :
                        order.status === 'REJECTED' ? 'bg-red-500/20 text-red-400' :
                        'bg-yellow-500/20 text-yellow-400'
                    }`}>
                        {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    {order.status === 'PENDING' && (
                        <div className="flex space-x-2">
                            <button 
                                onClick={() => updateStatus(order.id, 'PAID')}
                                className="text-green-500 hover:text-green-400 font-bold"
                            >
                                Approve
                            </button>
                            <button 
                                onClick={() => updateStatus(order.id, 'REJECTED')}
                                className="text-red-500 hover:text-red-400 font-bold"
                            >
                                Reject
                            </button>
                        </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Image Modal */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm" onClick={() => setSelectedImage(null)}>
            <div className="relative max-w-2xl w-full">
                <img src={selectedImage} alt="Payment Proof" className="w-full rounded-lg shadow-2xl" />
                <button 
                    className="absolute -top-10 right-0 text-white font-bold"
                    onClick={() => setSelectedImage(null)}
                >
                    Close [X]
                </button>
            </div>
        </div>
      )}
    </div>
  );
};

export default Admin;
