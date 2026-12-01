import type { OrderDetails } from '../types/payment.ts'

// Placeholder order until this is wired to a real API.
export const mockOrder: OrderDetails = {
  merchantName: 'homefood',
  customerName: 'Prasad Naik',
  phoneNumber: '+91 98765 43210',
  orderNumber: 'ORD-2026-104857',
  cartItems: ['Product Description'],
  orderValue: 2499,
  discount: 250,
  payableAmount: 2249,
}
