import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import AdminSidebar from '../../components/admin/AdminSidebar';
import { getProductDetails, updateProduct, uploadProductImage } from '../../services/productApi';
import toast from 'react-hot-toast';

const ProductEdit = () => {
  const { id: productId } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [price, setPrice] = useState(0);
  const [image, setImage] = useState('');
  const [publicId, setPublicId] = useState(''); // NEW: State to hold the Cloudinary public_id
  const [category, setCategory] = useState('');
  const [stock, setStock] = useState(0);
  const [description, setDescription] = useState('');
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const product = await getProductDetails(productId);
        setTitle(product.title);
        setPrice(product.price);
        // Load existing image URL and public_id if they exist
        setImage(product.images[0]?.url || '');
        setPublicId(product.images[0]?.public_id || 'sample');
        setCategory(product.category);
        setStock(product.stock);
        setDescription(product.description);
      } catch (error) {
        toast.error('Product not found');
      }
    };
    fetchProduct();
  }, [productId]);

  const uploadFileHandler = async (e) => {
    const file = e.target.files[0];
    const formData = new FormData();
    formData.append('image', file);
    setUploading(true);

    try {
      const res = await uploadProductImage(formData);
      toast.success('Image uploaded successfully');
      // Cloudinary typically returns url/secure_url and public_id
      setImage(res.url || res.secure_url); 
      setPublicId(res.public_id || 'uploaded_image'); 
    } catch (err) {
      toast.error('Image upload failed');
    } finally {
      setUploading(false);
    }
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      await updateProduct(productId, {
        title,
        price,
        // FIXED: Now sending both required fields to satisfy Mongoose validation
        images: [{ url: image, public_id: publicId }], 
        category,
        description,
        stock,
      });
      toast.success('Product updated');
      navigate('/admin/productlist');
    } catch (err) {
      toast.error('Failed to update product');
    }
  };

  return (
    <div className="flex flex-col md:flex-row gap-6">
      <AdminSidebar />
      <div className="flex-1 bg-white p-6 rounded-lg shadow-md max-w-2xl">
        <h1 className="text-2xl font-bold mb-6">Edit Product</h1>
        
        <form onSubmit={submitHandler} className="space-y-4">
          <div>
            <label className="block text-gray-700 font-medium mb-1">Name</label>
            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full border rounded p-2" required />
          </div>

          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block text-gray-700 font-medium mb-1">Price</label>
              <input type="number" value={price} onChange={(e) => setPrice(Number(e.target.value))} className="w-full border rounded p-2" required />
            </div>
            <div className="flex-1">
              <label className="block text-gray-700 font-medium mb-1">Stock</label>
              <input type="number" value={stock} onChange={(e) => setStock(Number(e.target.value))} className="w-full border rounded p-2" required />
            </div>
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">Category</label>
            <input type="text" value={category} onChange={(e) => setCategory(e.target.value)} className="w-full border rounded p-2" required />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">Image Upload</label>
            <input type="text" value={image} onChange={(e) => setImage(e.target.value)} placeholder="Image URL" className="w-full border rounded p-2 mb-2" readOnly />
            <input type="file" onChange={uploadFileHandler} className="w-full" />
            {uploading && <p className="text-sm text-gray-500 mt-1">Uploading to Cloudinary...</p>}
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">Description</label>
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows="4" className="w-full border rounded p-2" required></textarea>
          </div>

          <button type="submit" className="bg-primary text-white px-6 py-2 rounded hover:bg-primary-dark transition w-full">
            Update Product
          </button>
        </form>
      </div>
    </div>
  );
};

export default ProductEdit;