import React, { useState } from 'react';
import { LayoutDashboard, Users, FilePlus, DollarSign, BarChart3, Trash2 } from 'lucide-react';

const Admin = () => {
  const [activeTab, setActiveTab] = useState('overview');

  // Mock Data for Admin View
  const stats = [
    { label: 'Total Revenue', value: '₹1,24,500', icon: <DollarSign />, color: 'bg-green-500' },
    { label: 'Active Users', value: '1,240', icon: <Users />, color: 'bg-blue-500' },
    { label: 'Products Sold', value: '856', icon: <BarChart3 />, color: 'bg-purple-500' },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Admin Sidebar */}
      <div className="w-64 bg-gray-900 text-white p-6 hidden md:block">
        <h2 className="text-xl font-black mb-10 text-indigo-400">Admin Control</h2>
        <nav className="space-y-2">
          <button 
            onClick={() => setActiveTab('overview')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition ${activeTab === 'overview' ? 'bg-indigo-600' : 'hover:bg-gray-800'}`}
          >
            <LayoutDashboard size={20} /> Overview
          </button>
          <button 
            onClick={() => setActiveTab('products')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition ${activeTab === 'products' ? 'bg-indigo-600' : 'hover:bg-gray-800'}`}
          >
            <FilePlus size={20} /> Manage Content
          </button>
          <button 
            onClick={() => setActiveTab('users')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition ${activeTab === 'users' ? 'bg-indigo-600' : 'hover:bg-gray-800'}`}
          >
            <Users size={20} /> Manage Users
          </button>
        </nav>
      </div>

      {/* Main Admin Content */}
      <div className="flex-1 p-8">
        {activeTab === 'overview' && (
          <div className="animate-in fade-in duration-500">
            <h1 className="text-3xl font-black text-gray-900 mb-8">Platform Performance</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
              {stats.map((s, i) => (
                <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-5">
                  <div className={`${s.color} p-4 rounded-2xl text-white`}>{s.icon}</div>
                  <div>
                    <p className="text-sm font-bold text-gray-400 uppercase tracking-wider">{s.label}</p>
                    <p className="text-2xl font-black text-gray-900">{s.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Recent Orders Table */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-6 border-b border-gray-50 flex justify-between items-center">
                <h3 className="font-black text-gray-900">Recent Sales</h3>
                <button className="text-indigo-600 font-bold text-sm">View All</button>
              </div>
              <table className="w-full text-left">
                <thead className="bg-gray-50 text-gray-400 text-xs uppercase font-bold">
                  <tr>
                    <th className="px-6 py-4">User</th>
                    <th className="px-6 py-4">Material</th>
                    <th className="px-6 py-4">Amount</th>
                    <th className="px-6 py-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  <tr className="hover:bg-gray-50 transition">
                    <td className="px-6 py-4 font-bold text-gray-900">rahul@example.com</td>
                    <td className="px-6 py-4 text-gray-600 italic">Advanced React Guide</td>
                    <td className="px-6 py-4 font-black">₹499</td>
                    <td className="px-6 py-4"><span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">Success</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'products' && (
          <div className="animate-in slide-in-from-bottom duration-500">
             <div className="flex justify-between items-center mb-8">
               <h1 className="text-3xl font-black text-gray-900">Content Management</h1>
               <button className="bg-indigo-600 text-white px-6 py-3 rounded-2xl font-bold hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition">
                 + Upload New PDF
               </button>
             </div>
             {/* List items to delete or edit */}
             <div className="bg-white rounded-3xl p-6 border border-gray-100">
               <p className="text-gray-500 italic">Manage your e-books and mock tests here.</p>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;