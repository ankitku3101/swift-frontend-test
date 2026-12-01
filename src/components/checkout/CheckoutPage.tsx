import { RBI_FAQ } from '../../data/faq.ts'
import { mockOrder } from '../../data/order.ts'
import { useCheckout } from '../../hooks/useCheckout.ts'
import Loader from '../common/Loader.tsx'
import Modal from '../common/Modal.tsx'
import MobileContainer from '../layout/MobileContainer.tsx'
import PaymentMethods from '../payment-methods/PaymentMethods.tsx'
import CheckoutFooter from './CheckoutFooter.tsx'
import PaymentSummary from './PaymentSummary.tsx'

const order = mockOrder

export default function CheckoutPage() {
  const checkout = useCheckout(order)

  if (checkout.isProcessing) {
    return (
      <MobileContainer>
        <Loader text="Please wait while we process your payment" />
      </MobileContainer>
    )
  }

  // Same rule as the reference: the payment list starts at a fixed offset below the
  // sheet's top (240px), adjusted only for the cart rows, not for the card's real
  // height. On narrow screens the taller card therefore overlaps the heading.
  const sheetPaddingTop = checkout.cartExpanded ? 201 + 28 * order.cartItems.length : 185

  return (
    <MobileContainer>
      <header className="flex items-end px-7 pt-5 pb-[13px] text-white">
        {order.merchantLogo && (
          <div className="mr-[18px] flex size-[43px] items-center justify-center rounded-full bg-white">
            <img src={order.merchantLogo} alt="" className="size-[80%] rounded-[50px]" />
          </div>
        )}
        <div>
          <div className="text-xs">Paying to</div>
          <h1 className="text-xl font-normal text-accent">{order.merchantName}</h1>
        </div>
      </header>

      <PaymentSummary order={order} cartExpanded={checkout.cartExpanded} onToggleCart={checkout.toggleCart} />

      <div
        className="absolute top-[240px] left-0 z-0 w-full rounded-t-[30px] bg-panel"
        style={{ paddingTop: sheetPaddingTop }}
      >
        <div className="relative min-h-[calc(100vh-425px)]">
          <PaymentMethods checkout={checkout} />
          <CheckoutFooter canPay={checkout.canPay} onPay={checkout.proceedToPay} />
        </div>
      </div>

      {checkout.modal === 'saveCard' && (
        <Modal
          header="Save Card"
          okText="Save my card"
          cancelText="I will enter details every time"
          onOk={checkout.keepSavingCard}
          onCancel={checkout.stopSavingCard}
        >
          {/* The stray closing quote is in the reference copy too. */}
          <div>
            Are you sure you do not want to save this card? You will have to enter card details for every transaction."
          </div>
        </Modal>
      )}

      {checkout.modal === 'learnMore' && (
        <Modal header="Learn More" hideCancel onOk={checkout.closeModal} onCancel={checkout.closeModal}>
          <div className="max-h-[80vh] max-w-[980px] overflow-y-auto">
            {RBI_FAQ.map((faq, index) => (
              <div key={faq.question} className="mb-2">
                <div className="font-semibold">
                  {index + 1}. {faq.question}
                </div>
                <div>{faq.answer}</div>
              </div>
            ))}
          </div>
        </Modal>
      )}
    </MobileContainer>
  )
}
