import { OTHER_BANKS, POPULAR_BANKS } from '../../../data/paymentOptions.ts'
import OptionPicker from '../OptionPicker.tsx'

interface NetbankingPaymentProps {
  bank: string
  onChange: (bank: string) => void
}

const BANKS = [...POPULAR_BANKS, ...OTHER_BANKS]

export default function NetbankingPayment({ bank, onChange }: NetbankingPaymentProps) {
  return <OptionPicker options={BANKS} placeholder="Select Bank" value={bank} onChange={onChange} />
}
