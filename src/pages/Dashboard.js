import React from 'react';
import { useAuthStore } from '../store/authStore';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Clock, ChevronRight, Zap } from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuthStore();
  const navigate = useNavigate();

  // Mock data for purchased content
  const myLibrary = [
    { id: 1, title: "Advanced React Guide", type: "E-Book", expiry: "Dec 31, 2026", progress: "65%" },
    { id: 2, title: "Full Stack Mock Paper", type: "Mock Test", expiry: "June 15, 2026", progress: "Not Started" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      {/* Welcome Header */}
      <div className="bg-indigo-600 rounded-3xl p-8 mb-10 text-white flex flex-col md:flex-row justify-between items-center shadow-2xl shadow-indigo-200">
        <div>
          <h1 className="text-3xl font-black">Welcome back, {user?.name}!</h1>
          <p className="text-indigo-100 mt-1 font-medium">You have {myLibrary.length} active subscriptions.</p>
        </div>
        <div className="mt-6 md:mt-0 bg-white/10 backdrop-blur-md border border-white/20 px-6 py-3 rounded-2xl flex items-center gap-3">
          <Zap className="text-yellow-300" size={24} fill="currentColor" />
          <div>
            <p className="text-xs uppercase font-bold opacity-70 leading-none">Current Plan</p>
            <p className="text-lg font-black leading-none mt-1">{user?.plan || 'Standard'}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content Area */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-xl font-extrabold text-gray-900 flex items-center gap-2">
            <BookOpen className="text-indigo-600" size={24} /> 
            My Subscribed Materials
          </h2>
          
          <div className="grid gap-4">
            {myLibrary.map((item) => (
              <div key={item.id} className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center justify-between hover:border-indigo-200 hover:shadow-lg transition-all group">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-gray-50 rounded-xl flex items-center justify-center text-indigo-600 group-hover:bg-indigo-50 transition-colors">
                    <BookOpen size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 leading-tight">{item.title}</h3>
                    <div className="flex items-center gap-3 mt-1 text-sm text-gray-500">
                      <span className="flex items-center gap-1 font-medium italic"><Clock size={14} /> Expires: {item.expiry}</span>
                      <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                      <span className="font-bold text-indigo-500">{item.type}</span>
                    </div>
                  </div>
                </div>
                <button 
                  onClick={() => navigate(`/view/${item.id}`)}
                  className="bg-gray-900 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-indigo-600 transition-all shadow-md active:scale-95"
                >
                  Start Reading <ChevronRight size={18} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar Info */}
        <div className="space-y-6">
          <div className="bg-white border border-gray-100 rounded-3xl p-6">
            <h3 className="font-black text-gray-900 mb-4">Subscription Status</h3>
            <div className="space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500 font-medium">Account Status</span>
                <span className="text-green-600 font-bold bg-green-50 px-2 rounded">Active</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500 font-medium">Next Billing</span>
                <span className="text-gray-900 font-bold">Never (Lifetime)</span>
              </div>
              <div className="pt-4 border-t">
                <button className="w-full py-3 text-indigo-600 font-bold hover:bg-indigo-50 rounded-xl transition">
                  View Billing History
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;