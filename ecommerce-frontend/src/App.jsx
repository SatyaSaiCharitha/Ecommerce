import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useAuth } from './hooks/useAuth';

// Layouts/Common
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';

// Public Pages
import Home from './pages/public/Home';
import ProductDetails from './pages/public/ProductDetails';
import Login from './pages/public/Login';
import Register from './pages/public/Register';

// Private Pages
import Cart from './pages/private/Cart';
import Checkout from './pages/private/Checkout';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';

function App() {
  const { isAuthenticated, isAdmin } = useAuth();

  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <Toaster position="top-right" />
        
        <main className="flex-grow container mx-auto px-4 py-8">
          <Routes>
            {/* Public Routes (Anyone can access) */}
            <Route path="/" element={<Home />} />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Protected Routes (Must be logged in) */}
            <Route 
              path="/profile" 
              element={isAuthenticated ? <div>Profile Page</div> : <Navigate to="/login" />} 
            />
            <Route 
              path="/checkout" 
              element={isAuthenticated ? <Checkout /> : <Navigate to="/login?redirect=/checkout" />} 
            />

            {/* Admin Routes (Must be logged in AND an Admin) */}
            <Route 
              path="/admin/dashboard" 
              element={isAuthenticated && isAdmin ? <AdminDashboard /> : <Navigate to="/" />} 
            />
            {/* You can add your other admin routes here later (e.g., /admin/productlist) */}
          </Routes>
        </main>
        
        <Footer />
      </div>
    </Router>
  );
}

export default App;