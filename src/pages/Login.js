import React, { useState } from 'react';
import { useAuthStore } from '../store/authStore';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Smartphone, Mail } from 'lucide-react';

const Login = () => {
  const [step, setStep] = useState(1); // 1: Email/Mobile, 2: OTP
  const [loading, setLoading] = useState(false);
  const { login } = useAuthStore();
  const navigate = useNavigate();

  const handleSendOTP = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API Delay
    setTimeout(() => {
      setStep(2);
      setLoading(false);
    }, 800);
  };

  const handleVerifyOTP = (e) => {
    e.preventDefault();
    // Simulate successful backend verification
    login({ 
      name: "Guest Student", 
      email: "student@example.com", 
      plan: "Premium" 
    });
    navigate('/dashboard');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-10 border border-gray-100">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-indigo-50 text-indigo-600 rounded-2xl mb-4">
            <ShieldCheck size={40} />
          </div>
          <h2 className="text-3xl font-black text-gray-900 tracking-tight">Welcome Back</h2>
          <p className="text-gray-500 mt-2">Access your secure study materials</p>
        </div>

        {step === 1 ? (
          <form onSubmit={handleSendOTP} className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Email or Mobile Number</label>
              <div className="relative">
                <input 
                  type="text" required 
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none transition-all"
                  placeholder="name@example.com"
                />
                <Mail className="absolute left-4 top-4 text-gray-400" size={20} />
              </div>
            </div>
            <button type="submit" className="w-full bg-gray-900 text-white py-4 rounded-2xl font-bold hover:bg-indigo-600 shadow-lg shadow-indigo-100 transition-all">
              {loading ? "Requesting OTP..." : "Get One-Time Password"}
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOTP} className="space-y-6 animate-in fade-in duration-500">
            <div className="text-center">
              <p className="text-sm text-gray-600 mb-6 flex items-center justify-center gap-2">
                <Smartphone size={16} /> Enter the 4-digit code sent to your device
              </p>
              <div className="flex justify-center gap-3">
                {[1, 2, 3, 4].map((i) => (
                  <input key={i} type="text" maxLength="1" required className="w-14 h-16 text-center border-2 border-gray-100 rounded-2xl text-2xl font-black focus:border-indigo-500 bg-gray-50 outline-none" />
                ))}
              </div>
            </div>
            <button type="submit" className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-lg">
              Verify & Sign In
            </button>
            <button onClick={() => setStep(1)} className="w-full text-sm text-gray-400 font-medium hover:text-indigo-600 transition">
              Didn't receive code? Resend
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Login;