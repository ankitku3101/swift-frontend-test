import { WALLETS } from '../../../data/paymentOptions.ts'
import OptionPicker from '../OptionPicker.tsx'

interface WalletPaymentProps {
  wallet: string
  onChange: (wallet: string) => void
}

export default function WalletPayment({ wallet, onChange }: WalletPaymentProps) {
  return <OptionPicker options={WALLETS} placeholder="Select Wallet" value={wallet} onChange={onChange} />
}
