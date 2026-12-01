import type { ChangeEvent } from 'react'
import type { CardField, CardState } from '../../../types/payment.ts'
import { dataRow, fieldError, fieldLabel, textField } from '../styles.ts'

interface CardPaymentProps {
  card: CardState
  onFieldChange: (field: CardField, value: string) => void
  saveCard: boolean
  onToggleSaveCard: () => void
  onLearnMore: () => void
}

export default function CardPayment({ card, onFieldChange, saveCard, onToggleSaveCard, onLearnMore }: CardPaymentProps) {
  const bind = (field: CardField) => ({
    value: card[field],
    onChange: (event: ChangeEvent<HTMLInputElement>) => onFieldChange(field, event.target.value),
    className: textField,
  })

  return (
    <div>
      <div className={dataRow}>
        <div className={fieldLabel}>Enter card number</div>
        <div>
          <input {...bind('number')} placeholder="Card Number" name="cardNumber" type="number" autoComplete="cc-number" id="txtCardNumber" />
        </div>
      </div>

      <div className={`${dataRow} flex`}>
        <div className="pr-2.5">
          <div className={fieldLabel}>Expiry date</div>
          <div className="flex">
            <div className="pr-[5px]">
              <input {...bind('expiryMonth')} placeholder="MM" name="expiryMonth" type="tel" maxLength={2} autoComplete="cc-exp-month" id="txtExpiryMonth" />
            </div>
            <div className="pl-[5px]">
              <input {...bind('expiryYear')} placeholder="YYYY" name="expiryYear" type="tel" maxLength={4} autoComplete="cc-exp-year" id="txtExpiryYear" />
            </div>
          </div>
        </div>
        {/* No left padding: the reference passes its CVV class name as an inline style, so it never applies. */}
        <div>
          <div className={fieldLabel}>CVV</div>
          <div>
            <div>
              <input {...bind('cvv')} placeholder="CVV" name="cvv" type="tel" maxLength={4} autoComplete="cc-cvv" id="txtCVV" />
            </div>
          </div>
        </div>
      </div>

      <div className={dataRow}>
        <div className={fieldLabel}>Enter card holder&apos;s name</div>
        <div>
          <input {...bind('name')} placeholder="Name on Card" name="cardName" autoComplete="cc-name" id="txtCardName" />
        </div>
      </div>

      {card.error && <div className={fieldError}>{card.error}</div>}

      <div className="mr-2 flex items-center text-xs">
        <input
          type="checkbox"
          id="saveCard"
          name="saveCard"
          checked={saveCard}
          onChange={onToggleSaveCard}
          className="mt-[3px] mr-2 mb-[3px] ml-1"
        />
        <label>
          Save card as per new RBI guidelines.{' '}
          <span className="cursor-pointer text-[#00b050]" onClick={onLearnMore}>
            Learn More
          </span>
        </label>
      </div>
    </div>
  )
}
