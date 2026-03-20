import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { CheckCircle, Shield, ShoppingCart, ArrowLeft } from 'lucide-react';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useAuthStore();

  // In a real app, you'd fetch this from an API using the ID
  const product = {
    id: id,
    title: "Advanced React Guide (2026)",
    price: 499,
    description: "The ultimate guide to mastering React, including Hooks, Context API, and Performance Optimization.",
    features: ["Secure PDF Access", "Dynamic Watermarking", "Lifetime Updates", "Mobile Friendly"]
  };

  const handleBuy = () => {
    addToCart(product);
    navigate('/cart');
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <button onClick={() => navigate('/')} className="flex items-center gap-2 text-gray-500 hover:text-indigo-600 mb-8 transition">
        <ArrowLeft size={20} /> Back to Catalog
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Product Image/Preview Placeholder */}
        <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-[2rem] aspect-[3/4] flex items-center justify-center shadow-2xl">
          <div className="text-white text-center p-10">
            <Shield size={80} className="mx-auto mb-6 opacity-50" />
            <h2 className="text-3xl font-black">SECURE PREVIEW</h2>
            <p className="mt-4 opacity-80">Full content unlocked after purchase</p>
          </div>
        </div>

        {/* Product Info */}
        <div className="flex flex-col justify-center">
          <span className="text-indigo-600 font-bold uppercase tracking-widest text-sm">Premium E-Book</span>
          <h1 className="text-5xl font-black text-gray-900 mt-2 mb-6 tracking-tight">{product.title}</h1>
          <p className="text-gray-600 text-lg leading-relaxed mb-8">{product.description}</p>

          <div className="space-y-4 mb-10">
            {product.features.map((feature, index) => (
              <div key={index} className="flex items-center gap-3 text-gray-700 font-medium">
                <CheckCircle size={22} className="text-green-500" />
                {feature}
              </div>
            ))}
          </div>

          <div className="flex items-center gap-6 pt-6 border-t">
            <div>
              <p className="text-gray-400 text-sm font-bold uppercase">Price</p>
              <p className="text-4xl font-black text-gray-900">₹{product.price}</p>
            </div>
            <button 
              onClick={handleBuy}
              className="flex-1 bg-indigo-600 text-white h-16 rounded-2xl font-bold text-xl hover:bg-indigo-700 transition-all flex items-center justify-center gap-3 shadow-xl shadow-indigo-100"
            >
              <ShoppingCart size={24} /> Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;