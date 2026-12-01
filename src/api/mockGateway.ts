import type { PaymentMethodId } from '../types/payment.ts'

// Stand-ins for the payment gateway. The reference page runs on mock orders, so its
// gateway calls always fail; these fail the same way, with similar response times.

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export interface VerifyVpaResult {
  success: boolean
  message: string
}

/** The reference can't fetch a gateway key for a mock link, so it reports this. */
export async function verifyVpa(_vpa: string): Promise<VerifyVpaResult> {
  await wait(150)
  return { success: false, message: 'Could not verify your UPI Id. Please try again.' }
}

export interface PaymentRequest {
  method: PaymentMethodId
  amount: number
  saveCard: boolean
}

export async function createPayment(_request: PaymentRequest): Promise<never> {
  await wait(200)
  throw new Error('Mock gateway: payments always fail')
}
