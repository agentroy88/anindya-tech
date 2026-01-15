
import React, { useEffect, useState } from 'react';
import { AdminBackend } from '../../services/adminBackend';

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState({ totalOrders: 0, pending: 0, completed: 0, revenue: 0 });

  useEffect(() => {
    setStats(AdminBackend.getStats());
  }, []);

  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-white">Overview</h2>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard title="Total Revenue" value={`₹${stats.revenue}`} color="bg-green-500/10 text-green-400 border-green-500/20" />
        <StatCard title="Total Orders" value={stats.totalOrders} color="bg-brand-500/10 text-brand-400 border-brand-500/20" />
        <StatCard title="Pending Verifications" value={stats.pending} color="bg-amber-500/10 text-amber-400 border-amber-500/20" />
        <StatCard title="Completed Orders" value={stats.completed} color="bg-blue-500/10 text-blue-400 border-blue-500/20" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-[#0B1121] border border-slate-800 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-white mb-4">Quick Actions</h3>
            <div className="space-y-3">
                <a href="/#/admin/orders" className="block p-4 bg-slate-800 rounded-xl hover:bg-slate-700 transition flex justify-between items-center group">
                    <span className="text-slate-300">Review Pending Orders</span>
                    <span className="bg-amber-500 text-slate-900 text-xs font-bold px-2 py-1 rounded">{stats.pending}</span>
                </a>
                <a href="/#/admin/products" className="block p-4 bg-slate-800 rounded-xl hover:bg-slate-700 transition flex justify-between items-center">
                    <span className="text-slate-300">Manage Products</span>
                    <span className="text-slate-500">→</span>
                </a>
            </div>
        </div>
        
        <div className="bg-[#0B1121] border border-slate-800 rounded-2xl p-6">
             <h3 className="text-lg font-bold text-white mb-4">System Status</h3>
             <div className="flex items-center space-x-3 text-sm text-slate-400">
                 <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                 <span>Database: LocalStorage (Active)</span>
             </div>
             <p className="mt-4 text-xs text-slate-500">
                 Note: Since this uses LocalStorage, clearing browser cache will delete all admin data.
             </p>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, color }: { title: string, value: string | number, color: string }) => (
    <div className={`p-6 rounded-2xl border ${color}`}>
        <p className="text-sm font-medium opacity-80 uppercase tracking-wider">{title}</p>
        <p className="text-4xl font-black mt-2">{value}</p>
    </div>
);

export default Dashboard;
