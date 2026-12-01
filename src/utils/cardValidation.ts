import type { CardField, CardState } from '../types/payment.ts'

// Messages and rules mirror the reference page, which used moment.js in its
// forgiving (non-strict) parsing mode. The helpers below reproduce that parsing.

export const CARD_ERRORS = {
  number: 'Invalid card number. Please try again.',
  expiryMonth: 'Invalid expiry month. Please try again.',
  expiryYear: 'Invalid expiry year. Please try again.',
  expiry: 'Invalid expiry date. Please try again.',
  cvv: 'Invalid cvv. Please try again.',
  name: 'Invalid card holder name. Please try again.',
} as const

const DIGITS_ONLY = /^\d+$/

const daysInMonth = (year: number, month: number) => new Date(year, month, 0).getDate()

/** moment "YYYY": a 2-digit year maps to 1969–2068, anything else is taken as-is. */
const toYear = (digits: string) => {
  const n = Number(digits)
  return digits.length === 2 ? n + (n > 68 ? 1900 : 2000) : n
}

/** Like moment(value, 'MM').isValid(): first 1–2 digit run, must be 1–12. */
function isValidMonth(value: string): boolean {
  const match = /\d\d?/.exec(value)
  if (!match) return false
  const month = Number(match[0])
  return month >= 1 && month <= 12
}

/** Like moment(value, 'YYYY') being valid and after (now − 1 year). */
function isValidYear(value: string, now: Date): boolean {
  const match = /\d{1,4}/.exec(value)
  if (!match) return false
  const oneYearAgo = new Date(now)
  oneYearAgo.setFullYear(now.getFullYear() - 1)
  return new Date(toYear(match[0]), 0, 1) > oneYearAgo
}

/**
 * The reference builds `${year}-${month}-${lastDayOfCurrentMonth}` and parses it as
 * YYYY-MM-DD. So during a 31-day month, expiry months with fewer days (02, 04, 06,
 * 09, 11) fail as "Invalid expiry date". Kept as-is to match.
 */
function parseExpiry(year: string, month: string, now: Date): Date | null {
  let rest = `${year}-${month}-${daysInMonth(now.getFullYear(), now.getMonth() + 1)}`
  const take = (pattern: RegExp) => {
    const match = pattern.exec(rest)
    if (!match) return null
    rest = rest.slice(match.index + match[0].length)
    return match[0]
  }
  const y = take(/\d{1,4}/)
  const m = take(/\d\d?/)
  const d = take(/\d\d?/)
  if (!y || !m || !d) return null
  const fullYear = toYear(y)
  const monthNum = Number(m)
  const day = Number(d)
  if (monthNum < 1 || monthNum > 12 || day < 1 || day > daysInMonth(fullYear, monthNum)) return null
  return new Date(fullYear, monthNum - 1, day)
}

/**
 * Per-keystroke check. A field only ever sets its own message, and only clears
 * the current message if it is its own; other fields' messages are left alone.
 */
export function fieldError(field: CardField, value: string, current: string | undefined, now = new Date()) {
  const keepUnless = (own: string) => (current === own ? undefined : current)
  switch (field) {
    case 'number':
      return DIGITS_ONLY.test(value) ? keepUnless(CARD_ERRORS.number) : CARD_ERRORS.number
    case 'expiryMonth':
      return isValidMonth(value) ? keepUnless(CARD_ERRORS.expiryMonth) : CARD_ERRORS.expiryMonth
    case 'expiryYear':
      return isValidYear(value, now) ? keepUnless(CARD_ERRORS.expiryYear) : CARD_ERRORS.expiryYear
    case 'cvv':
      return value.length < 3 || value.length > 4 ? CARD_ERRORS.cvv : keepUnless(CARD_ERRORS.cvv)
    case 'name':
      // The reference's check here (`trim().length < 0`) can never fail.
      return keepUnless(CARD_ERRORS.name)
  }
}

/** Full check run on "Proceed to pay". Returns the first error, or undefined if valid. */
export function validateCard(card: CardState, now = new Date()): string | undefined {
  if (!card.number.trim() || !DIGITS_ONLY.test(card.number)) return CARD_ERRORS.number
  const expiry = card.expiryMonth && card.expiryYear ? parseExpiry(card.expiryYear, card.expiryMonth, now) : null
  if (!expiry || expiry < now) return CARD_ERRORS.expiry
  if (!card.cvv || card.cvv.length < 3 || card.cvv.length > 4) return CARD_ERRORS.cvv
  if (!card.name.trim()) return CARD_ERRORS.name
  return undefined
}

/** "Proceed to pay" enables once every card field has something in it. */
export const isCardComplete = (card: CardState) =>
  [card.number, card.expiryMonth, card.expiryYear, card.cvv, card.name].every((v) => v.trim().length > 0)
