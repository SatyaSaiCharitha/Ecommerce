import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' }, // Admin who created it
  title: { type: String, required: true },
  price: { type: Number, required: true },
  description: { type: String, required: true },
  category: { type: String, required: true },
  stock: { type: Number, required: true, default: 0 },
  images: [{ url: { type: String, required: true }, public_id: { type: String, required: true } }],
  ratings: { type: Number, default: 0 },
  numOfReviews: { type: Number, default: 0 },
}, { timestamps: true });

export default mongoose.model('Product', productSchema);