import Stripe from 'stripe';
import { env } from '../config/env.js';
import { AppError } from '../utils/AppError.js';

const stripe = env.stripeSecretKey ? new Stripe(env.stripeSecretKey) : null;

export const createPaymentIntent = async (amount, currency = 'usd', metadata = {}) => {
  if (!stripe) {
    return {
      id: `pi_mock_${Date.now()}`,
      client_secret: `mock_secret_${Date.now()}`,
      status: 'succeeded',
    };
  }

  return stripe.paymentIntents.create({
    amount: Math.round(amount * 100),
    currency,
    metadata,
    automatic_payment_methods: { enabled: true },
  });
};

export const confirmMockOrStripe = async (paymentIntentId) => {
  if (!stripe) return { status: 'succeeded' };
  return stripe.paymentIntents.retrieve(paymentIntentId);
};

export const requireStripe = () => {
  if (!stripe && env.nodeEnv === 'production') {
    throw new AppError('Stripe is not configured', 503);
  }
  return stripe;
};
