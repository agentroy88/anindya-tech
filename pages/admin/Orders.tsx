
import React, { useEffect, useState } from 'react';
import { AdminBackend } from '../../services/adminBackend';
import { Order, OrderStatus } from '../../types';

const Orders: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedProof, setSelectedProof] = useState<string | null>(null);

  useEffect(() => {
    setOrders(AdminBackend.getOrders().reverse()); // Newest first
  }, []);

  const handleStatusChange = (id: string, newStatus: OrderStatus) => {
    const updated = AdminBackend.updateOrderStatus(id, newStatus);
    setOrders(updated.reverse());
  };

  const deleteOrder = (id: string) => {
    if(window.confirm('Are you sure you want to delete this order?')) {
        const updated = AdminBackend.deleteOrder(id);
        setOrders(updated.reverse());
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-white">Order Management</h2>
      </div>

      <div className="overflow-x-auto bg-[#0B1121] border border-slate-800 rounded-2xl">
        <table className="w-full text-left text-sm text-slate-400">
          <thead className="bg-slate-900/50 text-xs uppercase font-bold text-slate-200 border-b border-slate-800">
            <tr>
              <th className="px-6 py-4">Order ID</th>
              <th className="px-6 py-4">Customer</th>
              <th className="px-6 py-4">Item</th>
              <th className="px-6 py-4">Amount</th>
              <th className="px-6 py-4">Proof</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {orders.map((order) => (
              <tr key={order.id} className="hover:bg-slate-800/30 transition">
                <td className="px-6 py-4 font-mono text-xs">{order.id}</td>
                <td className="px-6 py-4">
                  <div className="font-bold text-white">{order.customerName}</div>
                  <div className="text-xs">{order.customerEmail}</div>
                </td>
                <td className="px-6 py-4 text-white">{order.productTitle}</td>
                <td className="px-6 py-4 font-mono text-accent-400 font-bold">₹{order.amount}</td>
                <td className="px-6 py-4">
                    <button 
                        onClick={() => setSelectedProof(order.screenshotUrl)}
                        className="text-brand-400 hover:text-white underline text-xs"
                    >
                        View Screenshot
                    </button>
                </td>
                <td className="px-6 py-4">
                  <StatusDropdown 
                    current={order.status} 
                    onChange={(s) => handleStatusChange(order.id, s)} 
                  />
                </td>
                <td className="px-6 py-4 text-right">
                    <button onClick={() => deleteOrder(order.id)} className="text-red-500 hover:text-red-400 p-2">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                    </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        {orders.length === 0 && (
            <div className="p-12 text-center text-slate-500">No orders found.</div>
        )}
      </div>

      {/* Proof Modal */}
      {selectedProof && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm" onClick={() => setSelectedProof(null)}>
            <div className="relative max-w-3xl w-full max-h-[90vh]">
                <img src={selectedProof} alt="Proof" className="w-full h-full object-contain rounded-lg shadow-2xl" />
                <button 
                    className="absolute -top-12 right-0 text-white font-bold bg-slate-800 px-4 py-2 rounded-full hover:bg-slate-700"
                    onClick={() => setSelectedProof(null)}
                >
                    Close
                </button>
            </div>
        </div>
      )}
    </div>
  );
};

const StatusDropdown = ({ current, onChange }: { current: OrderStatus, onChange: (s: OrderStatus) => void }) => {
    const colors = {
        PENDING: 'bg-amber-500/20 text-amber-500',
        PAID: 'bg-blue-500/20 text-blue-500',
        COMPLETED: 'bg-green-500/20 text-green-500',
        REJECTED: 'bg-red-500/20 text-red-500'
    };

    return (
        <select 
            value={current}
            onChange={(e) => onChange(e.target.value as OrderStatus)}
            className={`bg-transparent border-none text-xs font-bold uppercase rounded px-2 py-1 cursor-pointer focus:ring-0 ${colors[current]}`}
        >
            <option value="PENDING" className="bg-slate-800 text-amber-500">Pending</option>
            <option value="PAID" className="bg-slate-800 text-blue-500">Paid (Verified)</option>
            <option value="COMPLETED" className="bg-slate-800 text-green-500">Completed</option>
            <option value="REJECTED" className="bg-slate-800 text-red-500">Rejected</option>
        </select>
    );
}

export default Orders;
