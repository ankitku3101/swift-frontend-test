import type { UpiState } from '../../../types/payment.ts'
import { accentButton, dataRow, fieldError, fieldLabel, textField } from '../styles.ts'

interface UpiPaymentProps {
  upi: UpiState
  onIdChange: (id: string) => void
  onVerify: () => void
}

export default function UpiPayment({ upi, onIdChange, onVerify }: UpiPaymentProps) {
  return (
    <div>
      <div className={dataRow}>
        <div className={fieldLabel}>Enter UPI Id</div>
        <div>
          {/* Uncontrolled, like the reference: after switching methods and back the box is
              empty again, while the previously typed ID is still what gets verified. */}
          <input
            className={textField}
            placeholder="abc@bank"
            name="upiID"
            id="txtUPIId"
            onChange={(event) => onIdChange(event.target.value)}
          />
        </div>
      </div>
      {upi.error && <div className={fieldError}>{upi.error}</div>}
      <div>
        {!upi.verified && (
          <button
            type="button"
            id="verifyBtn"
            onClick={onVerify}
            disabled={upi.verifying}
            className={`${accentButton} ${upi.verifying ? 'bg-[grey]' : 'bg-accent'}`}
          >
            {/* "Verifing..." (sic) matches the reference */}
            Verif{upi.verifying ? 'ing...' : 'y'}
          </button>
        )}
      </div>
    </div>
  )
}
