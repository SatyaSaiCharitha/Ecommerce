import express from 'express';
import { 
  getProducts, 
  getProductById, 
  createProduct,      // Added for dynamic creation
  updateProduct,      // Added for dynamic editing
  deleteProduct,      // Added for dynamic removal
  uploadProductImage  // Added for dynamic Cloudinary uploads
} from '../controllers/productController.js';

// Middlewares
import { protect } from '../middleware/authMiddleware.js';
import { admin } from '../middleware/adminMiddleware.js';
import upload from '../middleware/uploadMiddleware.js';

const router = express.Router();

/**
 * @route   GET /api/products
 * @desc    Get all products (Public)
 * * @route   POST /api/products
 * @desc    Create a product (Admin Only)
 */
router.route('/')
  .get(getProducts)
  .post(protect, admin, createProduct);

/**
 * @route   POST /api/products/upload
 * @desc    Upload product image to Cloudinary (Admin Only)
 */
router.post('/upload', protect, admin, upload.single('image'), uploadProductImage);

/**
 * @route   GET /api/products/:id
 * @desc    Get single product (Public)
 * * @route   PUT /api/products/:id
 * @desc    Update a product (Admin Only)
 * * @route   DELETE /api/products/:id
 * @desc    Delete a product (Admin Only)
 */
router.route('/:id')
  .get(getProductById)
  .put(protect, admin, updateProduct)
  .delete(protect, admin, deleteProduct);

export default router;