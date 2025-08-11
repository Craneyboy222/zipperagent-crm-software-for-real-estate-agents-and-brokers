import Stripe from 'stripe';
import { logger } from '../utils/logger';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', { apiVersion: '2020-08-27' });

class PaymentService {
  async createPaymentIntent(amount: number, currency: string) {
    try {
      const paymentIntent = await stripe.paymentIntents.create({
        amount,
        currency
      });
      return paymentIntent;
    } catch (error) {
      logger.error('Error creating payment intent', error);
      throw error;
    }
  }
}

export const paymentService = new PaymentService();