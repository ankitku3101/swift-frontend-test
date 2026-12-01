import cardLogo from '../../assets/icons/cardLogo.svg'
import netbankingLogo from '../../assets/icons/netbankingLogo.svg'
import upiLogo from '../../assets/icons/upiLogo.svg'
import walletLogo from '../../assets/icons/walletLogo.svg'
import type { Checkout } from '../../hooks/useCheckout.ts'
import type { PaymentMethodId } from '../../types/payment.ts'
import CardPayment from './card/CardPayment.tsx'
import NetbankingPayment from './netbanking/NetbankingPayment.tsx'
import PaymentOptionAccordion from './PaymentOptionAccordion.tsx'
import UpiPayment from './upi/UpiPayment.tsx'
import WalletPayment from './wallet/WalletPayment.tsx'

const PAYMENT_METHODS: { id: PaymentMethodId; title: string; logo: string }[] = [
  { id: 'upi', title: 'UPI', logo: upiLogo },
  { id: 'wallet', title: 'Wallet', logo: walletLogo },
  { id: 'card', title: 'Debit / Credit Card', logo: cardLogo },
  { id: 'netbanking', title: 'Net Banking', logo: netbankingLogo },
]

interface PaymentMethodsProps {
  checkout: Checkout
}

export default function PaymentMethods({ checkout }: PaymentMethodsProps) {
  const renderPanel = (id: PaymentMethodId) => {
    switch (id) {
      case 'upi':
        return <UpiPayment upi={checkout.upi} onIdChange={checkout.setUpiId} onVerify={checkout.verifyUpi} />
      case 'wallet':
        return <WalletPayment wallet={checkout.wallet} onChange={checkout.setWallet} />
      case 'card':
        return (
          <CardPayment
            card={checkout.card}
            onFieldChange={checkout.setCardField}
            saveCard={checkout.saveCard}
            onToggleSaveCard={checkout.toggleSaveCard}
            onLearnMore={checkout.openLearnMore}
          />
        )
      case 'netbanking':
        return <NetbankingPayment bank={checkout.bank} onChange={checkout.setBank} />
    }
  }

  return (
    <section aria-labelledby="payment-methods-heading" className="relative z-1 px-7 py-[5px]">
      {checkout.paymentError && (
        <div
          id="paymentFailedText"
          role="alert"
          className="mb-[18px] min-h-[30px] rounded-[10px] bg-[rgba(240,42,42,0.08)] py-2 text-center text-xs text-[#d32f2f]"
        >
          {checkout.paymentError}
        </div>
      )}

      <h2 id="payment-methods-heading" className="px-7 text-xs font-normal text-muted">
        Select Payment Method
      </h2>

      <div>
        {PAYMENT_METHODS.map(({ id, title, logo }) => (
          <PaymentOptionAccordion
            key={id}
            title={title}
            logo={logo}
            isOpen={checkout.selected === id}
            onSelect={() => checkout.selectMethod(id)}
          >
            {renderPanel(id)}
          </PaymentOptionAccordion>
        ))}
      </div>
    </section>
  )
}
