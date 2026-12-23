/**
 * services/orders.js — order create/read/cancel (V1 backend).
 */
import { api } from '@/lib/api.js';

export async function createOrder({ items, shippingAddress, payment, coupon = null }) {
  const { data } = await api.post('/orders', {
    items,
    shippingAddress,
    paymentMethod: 'razorpay',
    razorpay_order_id: payment.razorpay_order_id,
    razorpay_payment_id: payment.razorpay_payment_id,
    razorpay_signature: payment.razorpay_signature,
    coupon,
  });
  return data;
}

/** A single order (auth required; user's own or admin). Returns the order doc. */
export async function getOrder(id) {
  const { data } = await api.get(`/orders/${id}`);
  return data.order;
}

/** The signed-in user's orders (auth required). Returns { orders, total, page, pages }. */
export async function getMyOrders({ page = 1, limit = 20 } = {}) {
  const { data } = await api.get('/orders', { params: { page, limit } });
  return data;
}

/** Cancel a pending or confirmed order belonging to the signed-in customer. */
export async function cancelOrder(id) {
  const { data } = await api.put(`/orders/${id}/cancel`);
  return data.order;
}

/** Track a guest order using Order ID and email/phone lookup. Returns the order doc. */
export async function trackGuestOrder({ orderId, lookup }) {
  const { data } = await api.post('/orders/track-guest', { orderId, lookup });
  return data.order;
}
