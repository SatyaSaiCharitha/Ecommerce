import Product from '../models/Product.js';
import APIFeatures from '../utils/apiFeatures.js';
import { uploadToCloudinary } from '../utils/cloudinary.js';

// @desc    Fetch all products (with search & filter)
// @route   GET /api/products
export const getProducts = async (req, res) => {
  try {
    const resPerPage = 8;
    const productCount = await Product.countDocuments();

    const apiFeatures = new APIFeatures(Product.find(), req.query)
      .search()
      .filter()
      .paginate(resPerPage);

    const products = await apiFeatures.query;
    res.status(200).json({ count: products.length, productCount, products });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Fetch single product
// @route   GET /api/products/:id
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (product) {
      res.status(200).json(product);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create new product (Admin Only)
// @route   POST /api/products
export const createProduct = async (req, res) => {
  try {
    const product = new Product({
      user: req.user._id,
      title: 'New Product Name',
      price: 0,
      description: 'Enter product description here',
      category: 'Electronics',
      stock: 0,
      // FIXED: Replaced the broken via.placeholder.com link with a working one
      images: [{ url: 'https://placehold.co/300x300/png', public_id: 'sample' }],
    });

    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update a product (Admin Only)
// @route   PUT /api/products/:id
export const updateProduct = async (req, res) => {
  try {
    const { title, price, description, category, stock, images } = req.body;
    const product = await Product.findById(req.params.id);

    if (product) {
      product.title = title || product.title;
      product.price = price || product.price;
      product.description = description || product.description;
      product.category = category || product.category;
      product.stock = stock || product.stock;
      if (images) product.images = images;

      const updatedProduct = await product.save();
      res.status(200).json(updatedProduct);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a product (Admin Only)
// @route   DELETE /api/products/:id
export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (product) {
      await Product.deleteOne({ _id: product._id });
      res.status(200).json({ message: 'Product deleted successfully' });
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Upload product image to Cloudinary
// @route   POST /api/products/upload
export const uploadProductImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Please upload an image' });
    }

    const result = await uploadToCloudinary(req.file);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: 'Image upload failed', error: error.message });
  }
};