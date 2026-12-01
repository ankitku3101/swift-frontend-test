import swiftPayLogo from '../../assets/icons/swiftpay.svg'

interface CheckoutFooterProps {
  /** False until the selected payment method's details are filled in. */
  canPay: boolean
  onPay: () => void
}

/**
 * "Powered by" follows the payment list. The button is pinned to the bottom of
 * the payment sheet (absolute, not sticky), so it sits at the end of the page.
 */
export default function CheckoutFooter({ canPay, onPay }: CheckoutFooterProps) {
  return (
    <>
      <div className="relative z-1 mt-2.5 flex items-center justify-center pb-[75px]">
        <div className="mr-2.5 text-xs text-muted">Powered by</div>
        <img src={swiftPayLogo} alt="SwiftPay" className="h-6" />
      </div>
      <div className="absolute bottom-0 z-1 w-full">
        <button
          type="button"
          onClick={onPay}
          disabled={!canPay}
          className={`mt-5 h-[65px] w-full border-0 font-[Arial,sans-serif] text-lg text-white outline-0 ${
            canPay ? 'bg-accent' : 'bg-[grey]'
          }`}
        >
          PROCEED TO PAY
        </button>
      </div>
    </>
  )
}
