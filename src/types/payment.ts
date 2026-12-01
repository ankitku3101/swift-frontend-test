export type PaymentMethodId = 'upi' | 'wallet' | 'card' | 'netbanking'

export interface OrderDetails {
  /** Shown in the header under "Paying to". */
  merchantName: string
  /** Optional round logo shown left of "Paying to". */
  merchantLogo?: string
  customerName: string
  phoneNumber: string
  orderNumber: string
  /** Line-item descriptions listed under "View order". The button is hidden when empty. */
  cartItems: string[]
  orderValue: number
  discount: number
  /** Comes from the order (not computed), like the reference's orderTotal. */
  payableAmount: number
}

export interface UpiState {
  id: string
  verified: boolean
  verifying: boolean
  error?: string
}

export type CardField = 'number' | 'expiryMonth' | 'expiryYear' | 'cvv' | 'name'

export type CardState = Record<CardField, string> & { error?: string }

/** Which dialog is open, if any. */
export type CheckoutModal = 'saveCard' | 'learnMore' | null
