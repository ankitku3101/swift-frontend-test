import freechargeLogo from '../assets/logos/freecharge.png'
import hdfcLogo from '../assets/logos/hdfcBank.png'
import iciciLogo from '../assets/logos/iciciBank.png'
import payzappLogo from '../assets/logos/payzapp.png'
import sbiLogo from '../assets/logos/sbiBank.png'
import { BANK_NAMES } from './banks.ts'

export interface PaymentOption {
  key: string
  name: string
  /** Options with a logo are shown as tiles; the rest go in the dropdown. */
  logo?: string
}

/** Net banking: these three are tiles, every other bank is in "Select Bank". */
export const POPULAR_BANKS: PaymentOption[] = [
  { key: 'HDFC', name: BANK_NAMES.HDFC, logo: hdfcLogo },
  { key: 'SBIN', name: BANK_NAMES.SBIN, logo: sbiLogo },
  { key: 'ICIC', name: BANK_NAMES.ICIC, logo: iciciLogo },
]

export const OTHER_BANKS: PaymentOption[] = Object.entries(BANK_NAMES)
  .filter(([key]) => !POPULAR_BANKS.some((bank) => bank.key === key))
  .map(([key, name]) => ({ key, name }))

// "PayZap" (sic) is how the reference spells it.
export const WALLETS: PaymentOption[] = [
  { key: 'freecharge', name: 'Freecharge', logo: freechargeLogo },
  { key: 'payzapp', name: 'PayZap', logo: payzappLogo },
  { key: 'airtelmoney', name: 'Airtel Money' },
  { key: 'olamoney', name: 'Ola Money' },
  { key: 'jiomoney', name: 'Jio Money' },
  { key: 'mobikwik', name: 'Mobikwik' },
]
