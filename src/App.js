import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { ShoppingBag, BookOpen, LogOut } from 'lucide-react';

// Page Imports
import Catalog from './pages/Catalog';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Viewer from './pages/Viewer';
import Admin from './pages/Admin';
import Cart from './pages/Cart';
import ProductDetail from './pages/ProductDetail';
import Contact from './pages/Contact';

// Component Imports
import ProtectedRoute from './components/ProtectedRoute';
import { useAuthStore } from './store/authStore';

function App() {
  // ✅ Hook must be called INSIDE the function
  const { isAuthenticated, logout, user, cart } = useAuthStore();

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        {/* Global Navbar */}
        <nav className="bg-white border-b px-6 py-4 flex justify-between items-center shadow-sm sticky top-0 z-50">
          <Link to="/" className="flex items-center gap-2 text-indigo-600 font-black text-xl tracking-tighter">
            <BookOpen size={28} />
            <span>E-LEARNING</span>
          </Link>
          
          <div className="flex items-center gap-8">
            {/* Public Links */}
            <Link to="/" className="text-gray-600 hover:text-indigo-600 font-bold text-sm uppercase tracking-wider transition">
              Browse
            </Link>
            
            {/* Admin Link (Visible for Demo) */}
            <Link to="/admin" className="text-red-500 hover:bg-red-50 px-3 py-1 rounded-lg font-bold text-sm uppercase tracking-wider border border-red-100 transition">
              Admin Panel
            </Link>

            {/* Cart Link with Badge */}
            <Link to="/cart" className="relative text-gray-700 hover:text-indigo-600 transition">
              <ShoppingBag size={24} />
              {/* Check if cart exists and has items before showing badge */}
              {cart?.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-indigo-600 text-white text-[10px] font-black w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                  {cart.length}
                </span>
              )}
            </Link>

            {isAuthenticated ? (
              <div className="flex items-center gap-4 pl-6 border-l border-gray-100">
                <Link to="/dashboard" className="text-gray-900 font-extrabold text-sm hover:underline italic">
                  {user?.name}
                </Link>
                <button onClick={logout} className="text-gray-400 hover:text-red-500 transition">
                  <LogOut size={20} />
                </button>
              </div>
            ) : (
              <Link to="/login" className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl hover:bg-indigo-700 transition font-bold shadow-lg shadow-indigo-100">
                Sign In
              </Link>
            )}
          </div>
        </nav>

        {/* Routes Configuration */}
        <main>
          <Routes>
            <Route path="/" element={<Catalog />} />
            <Route path="/login" element={<Login />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/contact" element={<Contact />} />
            <Route 
              path="/dashboard" 
              element={<ProtectedRoute><Dashboard /></ProtectedRoute>} 
            />
            <Route 
              path="/view/:id" 
              element={<ProtectedRoute><Viewer /></ProtectedRoute>} 
            />
          </Routes>
        </main>

        <footer className="py-12 bg-white border-t border-gray-100 text-center">
  <div className="flex justify-center gap-8 mb-6 font-bold text-sm text-gray-400">
    <Link to="/" className="hover:text-indigo-600 transition">Catalog</Link>
    <Link to="/contact" className="hover:text-indigo-600 transition">Support</Link>
    <Link to="/admin" className="hover:text-indigo-600 transition">Admin</Link>
  </div>
  <p className="text-gray-300 text-xs font-medium uppercase tracking-[0.2em]">
    © 2026 E-Learning Subscription Platform. Secure Content Protected.
  </p>
</footer>
      </div>
    </Router>
  );
}

export default App;