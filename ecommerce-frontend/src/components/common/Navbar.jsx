import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User as UserIcon, Menu, X, LogOut, LayoutDashboard } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { useAuth } from '../../hooks/useAuth';
import { useCart } from '../../hooks/useCart';
import { logout } from '../../store/slices/authSlice';
import { logoutApi } from '../../services/authApi';
import toast from 'react-hot-toast';

const Navbar = () => {
  const { isAuthenticated, isAdmin, userInfo } = useAuth();
  const { cartItems } = useCart();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const cartCount = cartItems.reduce((acc, item) => acc + item.qty, 0);

  const handleLogout = async () => {
    try {
      await logoutApi();
      dispatch(logout());
      toast.success('Logged out successfully');
      navigate('/login');
    } catch (err) {
      toast.error('Logout failed');
    }
  };

  return (
    <nav className="bg-secondary text-white shadow-lg relative z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold tracking-wider text-primary">
            E-SHOP
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/cart" className="relative flex items-center hover:text-primary transition">
              <ShoppingCart className="w-6 h-6" />
              <span className="ml-2">Cart</span>
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Admin Panel Button - Now explicitly visible on the main navbar */}
            {isAdmin && (
              <Link to="/admin/dashboard" className="flex items-center hover:text-primary transition">
                <LayoutDashboard className="w-5 h-5 mr-1" />
                <span>Admin</span>
              </Link>
            )}

            {isAuthenticated ? (
              <div className="relative">
                <button 
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center space-x-1 hover:text-primary transition"
                >
                  <UserIcon className="w-6 h-6" />
                  <span>{userInfo.name}</span>
                </button>

                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white text-gray-800 rounded-md shadow-xl py-2 z-50">
                    <Link to="/profile" className="block px-4 py-2 hover:bg-gray-100" onClick={() => setDropdownOpen(false)}>Profile</Link>
                    <button onClick={handleLogout} className="w-full text-left px-4 py-2 hover:bg-gray-100 flex items-center text-red-600">
                      <LogOut className="w-4 h-4 mr-2" /> Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login" className="flex items-center hover:text-primary transition">
                <UserIcon className="w-6 h-6 mr-1" /> Login
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2 border-t border-gray-600 pt-2">
            <Link to="/cart" className="block px-4 py-2 hover:bg-gray-700 rounded" onClick={() => setIsOpen(false)}>
              Cart ({cartCount})
            </Link>
            {isAdmin && (
              <Link to="/admin/dashboard" className="block px-4 py-2 hover:bg-gray-700 rounded text-primary" onClick={() => setIsOpen(false)}>
                Admin Panel
              </Link>
            )}
            {isAuthenticated ? (
              <>
                <Link to="/profile" className="block px-4 py-2 hover:bg-gray-700 rounded" onClick={() => setIsOpen(false)}>Profile</Link>
                <button onClick={() => { handleLogout(); setIsOpen(false); }} className="w-full text-left px-4 py-2 text-red-400 hover:bg-gray-700 rounded">
                  Logout
                </button>
              </>
            ) : (
              <Link to="/login" className="block px-4 py-2 hover:bg-gray-700 rounded" onClick={() => setIsOpen(false)}>
                Login
              </Link>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;