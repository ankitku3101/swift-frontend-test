import { useId } from 'react'
import downArrow from '../../assets/icons/downArrow.svg'
import type { OrderDetails } from '../../types/payment.ts'
import { formatINR } from '../../utils/currency.ts'
import { getSavingPercent } from '../../utils/order.ts'
import SavingsPill from './SavingsPill.tsx'

interface PaymentSummaryProps {
  order: OrderDetails
  cartExpanded: boolean
  onToggleCart: () => void
}

export default function PaymentSummary({ order, cartExpanded, onToggleCart }: PaymentSummaryProps) {
  const cartId = useId()
  const savingPercent = getSavingPercent(order)
  const showSavings = order.discount > 0 || savingPercent > 0
  // Same (inverted-looking) rule as the reference: the row and the pill show opposite forms.
  const discountShownAsPercent = order.discount < savingPercent

  return (
    <section
      aria-label="Payment summary"
      className="relative z-1 mx-7 my-[13px] rounded-[10px] bg-white px-7 py-4 shadow-[4px_1px_10px_rgba(0,0,0,0.2)]"
    >
      <div className="border-b border-divider pb-[15px]">
        <div className="mb-2.5 text-xl leading-6 font-bold">Hi {order.customerName},</div>
        <div className="text-base">{order.phoneNumber}</div>
      </div>

      <div className="mt-4 flex items-center justify-between text-subtle">
        <div className="text-base font-bold">Order {order.orderNumber}</div>
        {order.cartItems.length > 0 && (
          <button
            type="button"
            onClick={onToggleCart}
            aria-expanded={cartExpanded}
            aria-controls={cartId}
            className="cursor-pointer text-left text-xs"
          >
            View order
            <img src={downArrow} alt="" className="ml-2 inline align-baseline" />
          </button>
        )}
      </div>

      {cartExpanded && (
        <div id={cartId} className="mt-4 border-b border-[#f4f4f4] pb-2">
          {order.cartItems.map((item) => (
            <div key={item} title={item} className="mb-2 truncate text-sm leading-5 last:mb-0">
              {item}
            </div>
          ))}
        </div>
      )}

      <div className="mt-4 border-b border-divider pb-6 text-black">
        <div className="mt-6 mb-4 flex items-center justify-between text-base">
          <div>Order Value</div>
          <div>{formatINR(order.orderValue)}</div>
        </div>
        {showSavings && (
          <>
            <div className="mb-4 flex items-center justify-between text-xs">
              <div>Discount</div>
              <div>{discountShownAsPercent ? `${savingPercent}%` : formatINR(order.discount)}</div>
            </div>
            <SavingsPill>
              Total saving of {discountShownAsPercent ? formatINR(order.discount) : `${savingPercent}%`} on this order
            </SavingsPill>
          </>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between text-base">
        <div>Payable Amount</div>
        <div>{formatINR(order.payableAmount)}</div>
      </div>
    </section>
  )
}
