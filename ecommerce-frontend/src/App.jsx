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
import OrderDetails from './pages/private/OrderDetails';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import ProductList from './pages/admin/ProductList';
import OrderList from './pages/admin/OrderList';
import UserList from './pages/admin/UserList';
import ProductEdit from './pages/admin/ProductEdit';

function App() {
  const { isAuthenticated, isAdmin } = useAuth();

  return (
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <Toaster position="top-right" />
        
        <main className="flex-grow container mx-auto px-4 py-8">
          <Routes>

            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Protected Routes */}
            <Route 
              path="/profile" 
              element={isAuthenticated ? <div>Profile Page</div> : <Navigate to="/login" />} 
            />
            <Route 
              path="/checkout" 
              element={isAuthenticated ? <Checkout /> : <Navigate to="/login?redirect=/checkout" />} 
            />

            {/* Admin Routes */}
            <Route 
              path="/admin/dashboard" 
              element={isAuthenticated && isAdmin ? <AdminDashboard /> : <Navigate to="/" />} 
            />
            <Route 
              path="/admin/productlist" 
              element={isAuthenticated && isAdmin ? <ProductList /> : <Navigate to="/" />} 
            />
            <Route 
              path="/admin/orderlist" 
              element={isAuthenticated && isAdmin ? <OrderList /> : <Navigate to="/" />} 
            />
            <Route 
              path="/admin/userlist" 
              element={isAuthenticated && isAdmin ? <UserList /> : <Navigate to="/" />} 
            />

            {/* Product Edit */}
            <Route 
              path="/admin/product/:id/edit" 
              element={isAuthenticated && isAdmin ? <ProductEdit /> : <Navigate to="/" />} 
            />

          </Routes>
        </main>
        
        <Footer />
      </div>
    </Router>
  );
}

export default App;