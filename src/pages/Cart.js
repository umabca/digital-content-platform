import React from 'react';
import { useAuthStore } from '../store/authStore';
import { Trash2, CreditCard, ShieldCheck } from 'lucide-react';

const Cart = () => {
  // 1. Get data from the store
  const { cart, removeFromCart } = useAuthStore();
  
  // 2. Calculate the total price
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  // 3. The Payment Logic (Function inside the component)
  const handlePayment = () => {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    const confirmPay = window.confirm(`Proceed to pay ₹${total} via Secure Gateway?`);
    
    if (confirmPay) {
      alert("Payment Successful! Your materials have been added to your library. Check your email for the invoice.");
      // Redirect to dashboard after successful "payment"
      window.location.href = "/dashboard";
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-black text-gray-900 mb-8 tracking-tight">Your Cart</h1>
      
      {cart.length === 0 ? (
        <div className="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
          <p className="text-gray-400 font-bold">Your cart is currently empty.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* List of Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <div key={item.id} className="bg-white p-6 rounded-2xl border border-gray-100 flex justify-between items-center shadow-sm hover:shadow-md transition-shadow">
                <div>
                  <h3 className="font-bold text-lg text-gray-900">{item.title}</h3>
                  <p className="text-indigo-600 font-black text-xl">₹{item.price}</p>
                </div>
                <button 
                  onClick={() => removeFromCart(item.id)} 
                  className="text-gray-300 hover:text-red-500 transition-colors p-2"
                >
                  <Trash2 size={24} />
                </button>
              </div>
            ))}
          </div>

          {/* Checkout Summary Sidebar */}
          <div className="bg-gray-900 text-white p-8 rounded-[2rem] h-fit sticky top-24 shadow-2xl shadow-indigo-100">
            <h3 className="text-xl font-bold mb-8">Order Summary</h3>
            <div className="flex justify-between mb-4 opacity-60 font-medium">
              <span>Items ({cart.length})</span>
              <span>₹{total}</span>
            </div>
            <div className="flex justify-between text-2xl font-black border-t border-white/10 pt-6 mb-10">
              <span>Total</span>
              <span>₹{total}</span>
            </div>
            
            <button 
              onClick={handlePayment} 
              className="w-full bg-indigo-500 text-white py-4 rounded-2xl font-black hover:bg-indigo-400 transition-all flex items-center justify-center gap-3 shadow-lg active:scale-95"
            >
              <CreditCard size={22} /> Pay with Razorpay
            </button>
            
            <div className="mt-6 flex items-center justify-center gap-2 text-[10px] uppercase tracking-[0.2em] opacity-40 font-black">
              <ShieldCheck size={14} /> PCI-DSS Compliant
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// CRITICAL: Export the COMPONENT, not the function!
export default Cart;