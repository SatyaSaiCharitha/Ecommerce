import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminSidebar from '../../components/admin/AdminSidebar';
import { getProducts, createProduct, deleteProduct } from '../../services/productApi';
import toast from 'react-hot-toast';
import { Edit, Trash2, Plus } from 'lucide-react';

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchProducts = async () => {
    try {
      const data = await getProducts();
      setProducts(data.products);
    } catch (error) {
      toast.error('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleCreateProduct = async () => {
    if (window.confirm('Are you sure you want to create a new product?')) {
      try {
        const newProduct = await createProduct();
        toast.success('Sample product created');
        // Redirect to the edit page immediately
        navigate(`/admin/product/${newProduct._id}/edit`);
      } catch (error) {
        toast.error('Failed to create product');
      }
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await deleteProduct(id);
        toast.success('Product deleted');
        fetchProducts(); // Refresh list
      } catch (error) {
        toast.error('Failed to delete product');
      }
    }
  };

  return (
    <div className="flex flex-col md:flex-row gap-6">
      <AdminSidebar />
      <div className="flex-1 bg-white p-6 rounded-lg shadow-md overflow-x-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Products Management</h1>
          <button 
            onClick={handleCreateProduct}
            className="bg-primary text-white px-4 py-2 rounded flex items-center hover:bg-primary-dark transition"
          >
            <Plus className="w-5 h-5 mr-1" /> Create Product
          </button>
        </div>

        {loading ? (
          <p>Loading products...</p>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-100">
                <th className="p-3 border-b">ID</th>
                <th className="p-3 border-b">NAME</th>
                <th className="p-3 border-b">PRICE</th>
                <th className="p-3 border-b">CATEGORY</th>
                <th className="p-3 border-b">ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product._id} className="hover:bg-gray-50">
                  <td className="p-3 border-b text-sm">{product._id}</td>
                  <td className="p-3 border-b">{product.title}</td>
                  <td className="p-3 border-b">₹{product.price}</td>
                  <td className="p-3 border-b">{product.category}</td>
                  <td className="p-3 border-b flex space-x-3">
                    <button 
                      onClick={() => navigate(`/admin/product/${product._id}/edit`)}
                      className="text-blue-500 hover:text-blue-700"
                    >
                      <Edit className="w-5 h-5" />
                    </button>
                    <button 
                      onClick={() => handleDelete(product._id)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default ProductList;