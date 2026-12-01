import { useEffect, useState } from 'react'
import { createPayment, verifyVpa } from '../api/mockGateway.ts'
import type { CardField, CardState, CheckoutModal, OrderDetails, PaymentMethodId, UpiState } from '../types/payment.ts'
import { fieldError, isCardComplete, validateCard } from '../utils/cardValidation.ts'

export const PAYMENT_FAILED_MESSAGE =
  'Transaction was not successful, if money has been deducted, it will be refunded within 72 hours.'
const UPI_INVALID = 'Invalid UPI Id. Please try again.'
const UPI_PATTERN = /^.+@.+$/
const ERROR_VISIBLE_MS = 10_000

const EMPTY_CARD: CardState = { number: '', expiryMonth: '', expiryYear: '', cvv: '', name: '' }

/**
 * All checkout state lives here (like the reference's single page component), so a
 * method's details survive switching methods and the full-screen payment loader.
 */
export function useCheckout(order: OrderDetails) {
  const [selected, setSelected] = useState<PaymentMethodId | null>(null)
  const [upi, setUpi] = useState<UpiState>({ id: '', verified: false, verifying: false })
  const [card, setCard] = useState<CardState>(EMPTY_CARD)
  const [saveCard, setSaveCard] = useState(true)
  const [bank, setBank] = useState('')
  const [wallet, setWallet] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)
  const [paymentError, setPaymentError] = useState<string>()
  const [cartExpanded, setCartExpanded] = useState(false)
  const [modal, setModal] = useState<CheckoutModal>(null)

  // The failure banner hides itself after 10 seconds.
  useEffect(() => {
    if (!paymentError) return
    const timer = setTimeout(() => setPaymentError(undefined), ERROR_VISIBLE_MS)
    return () => clearTimeout(timer)
  }, [paymentError])

  const canPay = (() => {
    switch (selected) {
      case 'upi':
        return upi.id.trim().length > 0 && upi.verified && UPI_PATTERN.test(upi.id)
      case 'card':
        return isCardComplete(card)
      case 'netbanking':
        return bank.trim().length > 0
      case 'wallet':
        return wallet.trim().length > 0
      default:
        return false
    }
  })()

  /** Runs on any click inside a method's card (as in the reference), so it also un-verifies UPI. */
  const selectMethod = (id: PaymentMethodId) => {
    setSelected(id)
    setUpi((u) => (u.verified ? { ...u, verified: false } : u))
  }

  const setUpiId = (id: string) => setUpi((u) => ({ ...u, id }))

  const verifyUpi = async () => {
    const id = upi.id
    setUpi((u) => ({ ...u, verifying: true }))
    if (!UPI_PATTERN.test(id)) {
      // Matches the reference: the error shows but `verifying` is never reset, so the
      // button stays disabled on "Verifing..." until the page is reloaded.
      setUpi((u) => ({ ...u, error: UPI_INVALID }))
      return
    }
    const result = await verifyVpa(id)
    setUpi((u) =>
      result.success
        ? { ...u, error: undefined, verifying: false, verified: true }
        : { ...u, error: result.message, verified: false, verifying: false },
    )
  }

  const setCardField = (field: CardField, value: string) =>
    setCard((c) => ({ ...c, [field]: value, error: fieldError(field, value, c.error) }))

  /** Unticking asks for confirmation first; ticking again is immediate. */
  const toggleSaveCard = () => (saveCard ? setModal('saveCard') : setSaveCard(true))
  const keepSavingCard = () => setModal(null)
  const stopSavingCard = () => {
    setSaveCard(false)
    setModal(null)
  }

  const proceedToPay = async () => {
    if (!selected) return
    setIsProcessing(true)
    if (selected === 'card') {
      const error = validateCard(card)
      setCard((c) => ({ ...c, error }))
      if (error) {
        setIsProcessing(false)
        return
      }
    }
    // The reference re-runs UPI verification here and carries on without waiting for it.
    if (selected === 'upi') void verifyUpi()
    try {
      await createPayment({ method: selected, amount: order.payableAmount, saveCard })
    } catch {
      setPaymentError(PAYMENT_FAILED_MESSAGE)
      setIsProcessing(false)
    }
  }

  return {
    selected,
    selectMethod,
    upi,
    setUpiId,
    verifyUpi,
    card,
    setCardField,
    saveCard,
    toggleSaveCard,
    keepSavingCard,
    stopSavingCard,
    bank,
    setBank,
    wallet,
    setWallet,
    canPay,
    proceedToPay,
    isProcessing,
    paymentError,
    cartExpanded,
    toggleCart: () => setCartExpanded((open) => !open),
    modal,
    openLearnMore: () => setModal('learnMore'),
    closeModal: () => setModal(null),
  }
}

export type Checkout = ReturnType<typeof useCheckout>
