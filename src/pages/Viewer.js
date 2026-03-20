import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ShieldAlert } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { useSecurity } from '../hooks/useSecurity'; // Ensure this hook exists

const Viewer = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuthStore();

  // Call the security hook to disable right-click/F12
  useSecurity();

  return (
    <div className="h-screen bg-gray-900 flex flex-col select-none">
      <div className="bg-gray-800 p-4 text-white flex justify-between items-center shadow-md">
        <button onClick={() => navigate('/dashboard')} className="flex items-center gap-2 hover:text-indigo-400 transition">
          <ArrowLeft size={20} /> Back to Library
        </button>
        <div className="flex items-center gap-2 text-yellow-500 text-sm font-bold">
          <ShieldAlert size={16} /> PROTECTED CONTENT MODE
        </div>
      </div>

      <div className="flex-1 relative overflow-auto p-4 md:p-10 flex justify-center bg-gray-700">
        {/* Dynamic Watermark */}
        <div className="absolute inset-0 pointer-events-none z-50 overflow-hidden opacity-10 flex flex-wrap justify-around content-around">
          {[...Array(15)].map((_, i) => (
            <div key={i} className="rotate-[-45deg] text-white text-lg font-bold">
              {user?.email} <br/> {new Date().toLocaleDateString()}
            </div>
          ))}
        </div>

        {/* Mock Content Area */}
        <div className="bg-white w-full max-w-4xl min-h-[1000px] shadow-2xl p-12">
          <h1 className="text-3xl font-bold border-b pb-4 mb-6">Material ID: {id}</h1>
          <p className="text-gray-700 leading-relaxed mb-4">
            Welcome to your premium study material. This content is licensed to <strong>{user?.name}</strong>.
          </p>
          <div className="h-96 bg-gray-50 border-2 border-dashed border-gray-200 rounded-lg flex items-center justify-center text-gray-400">
            [PDF Content Rendering via Worker]
          </div>
        </div>
      </div>
    </div>
  );
};

export default Viewer; // Crucial: ensure this export exists!