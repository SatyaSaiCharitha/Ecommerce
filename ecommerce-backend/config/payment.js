import Stripe from 'stripe';
import dotenv from 'dotenv';

dotenv.config();

/**
 * STRIPE CONFIGURATION
 * Make sure you have STRIPE_SECRET_KEY in your .env file
 */
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  // Good practice to pin your API version so future Stripe updates don't break your app
  apiVersion: '2023-10-16', 
  appInfo: {
    name: 'MERN eCommerce App',
    version: '1.0.0',
  },
});

export default stripe;

/* ========================================================================
ALTERNATIVE: RAZORPAY CONFIGURATION (If you prefer Indian gateways)
========================================================================
Run: npm install razorpay

import Razorpay from 'razorpay';
import dotenv from 'dotenv';

dotenv.config();

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

export default razorpay;
========================================================================
*/