import { useRef, type ReactNode } from 'react'
import downArrow from '../../assets/icons/downArrow.svg'
import { smoothScrollTo } from '../../utils/smoothScroll.ts'

interface PaymentOptionAccordionProps {
  title: string
  /** 43×43 round logo */
  logo: string
  isOpen: boolean
  /** Called on any click inside the card, including inside its open form. */
  onSelect: () => void
  children: ReactNode
}

/**
 * Full-width payment method card. As in the reference, any click inside it
 * (header or form) selects the method and smooth-scrolls it to 80px from the top.
 * Clicking the open method again keeps it open.
 */
export default function PaymentOptionAccordion({ title, logo, isOpen, onSelect, children }: PaymentOptionAccordionProps) {
  const ref = useRef<HTMLDivElement>(null)

  return (
    <div ref={ref} onClick={() => ref.current && smoothScrollTo(ref.current)}>
      <div
        onClick={onSelect}
        className={`mt-4 rounded-[10px] bg-white px-6 py-3.5 text-base text-muted shadow-[0_4px_4px_rgba(0,0,0,0.04)] ${
          isOpen ? 'border border-accent' : ''
        }`}
      >
        <button type="button" aria-expanded={isOpen} className="flex w-full items-center justify-between text-left">
          {/* inline (not block) images keep the reference's 46px row height */}
          <span className="shrink-0">
            <img src={logo} alt="" className="inline max-w-none align-baseline" />
          </span>
          <span className="w-full pl-4">{title}</span>
          {!isOpen && (
            <span className="shrink-0">
              <img src={downArrow} alt="" className="inline max-w-none align-baseline" />
            </span>
          )}
        </button>
        {isOpen && children}
      </div>
    </div>
  )
}
