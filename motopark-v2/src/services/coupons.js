import { api } from '@/lib/api.js';

/**
 * Validates a coupon code against a cart subtotal.
 * `api` rejects with `{ code, message, raw }`; read `err.raw?.response?.data`
 * when present so backend reason strings reach the UI intact.
 * @param {string} code
 * @param {number} subtotalINR
 * @returns {Promise<{ valid: boolean, code: string, message: string, coupon?: object }>}
 */
export async function validateCoupon(code, subtotalINR) {
  try {
    const { data } = await api.post('/coupons/validate', {
      code,
      subtotalINR,
    });
    return data;
  } catch (err) {
    const payload = err?.raw?.response?.data || err?.response?.data;
    if (payload && typeof payload === 'object') {
      return payload;
    }
    return {
      valid: false,
      code: 'INVALID',
      message: err?.message || 'Failed to validate coupon. Please try again.',
    };
  }
}
