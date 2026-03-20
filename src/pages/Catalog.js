import React, { useState } from 'react';
import { useAuthStore } from '../store/authStore';
import { ShoppingCart, Eye, BookOpen, FileText, Search, Filter } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const products = [
  { id: 1, title: "Advanced React Guide", price: 499, type: "E-Book", category: "React" },
  { id: 2, title: "Full Stack Mock Paper", price: 299, type: "Mock Test", category: "Full Stack" },
  { id: 3, title: "Node.js Mastery", price: 399, type: "E-Book", category: "Backend" },
  { id: 4, title: "Python for Beginners", price: 199, type: "E-Book", category: "Python" },
];

const Catalog = () => {
  const { addToCart } = useAuthStore();
  const navigate = useNavigate();
  
  // New States for Search and Filter
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Logic: Filter products based on search and category
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = ["All", "React", "Full Stack", "Backend", "Python"];

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-6">
          <div>
            <h1 className="text-4xl font-black text-gray-900 tracking-tight">Digital Materials</h1>
            <p className="text-gray-500 mt-1">Explore our high-quality study resources.</p>
          </div>

          {/* Search & Filter Bar */}
          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search className="absolute left-4 top-3.5 text-gray-400" size={20} />
              <input 
                type="text"
                placeholder="Search materials..."
                className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all shadow-sm"
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="relative">
              <Filter className="absolute left-4 top-3.5 text-gray-400" size={18} />
              <select 
                className="pl-12 pr-8 py-3 bg-white border border-gray-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all shadow-sm appearance-none font-medium cursor-pointer"
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <div 
                key={product.id} 
                className="group bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
              >
                <div 
                  onClick={() => navigate(`/product/${product.id}`)}
                  className="relative h-48 bg-indigo-50 flex items-center justify-center cursor-pointer"
                >
                  {product.type === "E-Book" ? <BookOpen size={50} className="text-indigo-200" /> : <FileText size={50} className="text-indigo-200" />}
                  <div className="absolute inset-0 bg-indigo-600/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                     <div className="bg-white px-4 py-2 rounded-full flex items-center gap-2 text-indigo-600 font-bold shadow-lg scale-90 group-hover:scale-100 transition-transform">
                       <Eye size={18} /> View Details
                     </div>
                  </div>
                </div>

                <div className="p-6">
                  <span className="text-[10px] font-black uppercase text-indigo-500 tracking-widest">{product.category}</span>
                  <h3 className="font-black text-xl text-gray-900 mt-1 mb-6 group-hover:text-indigo-600 transition-colors">{product.title}</h3>
                  
                  <div className="flex justify-between items-center border-t pt-6">
                    <span className="text-2xl font-black text-gray-900">₹{product.price}</span>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        addToCart(product);
                        alert("Added to cart!");
                      }}
                      className="bg-gray-900 text-white px-5 py-2.5 rounded-xl hover:bg-indigo-600 transition shadow-lg flex items-center gap-2"
                    >
                      <ShoppingCart size={18} /> Add
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-[3rem] border border-dashed border-gray-200">
            <Search size={48} className="mx-auto text-gray-200 mb-4" />
            <h2 className="text-xl font-bold text-gray-400">No materials found matching your search.</h2>
          </div>
        )}
      </div>
    </div>
  );
};

export default Catalog;