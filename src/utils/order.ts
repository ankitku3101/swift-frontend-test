import type { OrderDetails } from '../types/payment.ts'

/** Discount as a percentage of order value, rounded to 2 decimals (e.g. 0.4). */
export function getSavingPercent(order: OrderDetails): number {
  if (!order.orderValue) return 0
  return Number(((order.discount / order.orderValue) * 100).toFixed(2))
}
