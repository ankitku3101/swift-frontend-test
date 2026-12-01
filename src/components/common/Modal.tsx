import type { ReactNode } from 'react'

interface ModalProps {
  header: ReactNode
  children: ReactNode
  okText?: string
  cancelText?: string
  hideCancel?: boolean
  onOk: () => void
  onCancel: () => void
}

const nativeButton = 'ml-2 cursor-pointer px-2.5 py-px font-[Arial,sans-serif] text-[13.3333px] max-[320px]:text-[11px]'

/**
 * Dialog laid out like the reference. The reference's `position: fixed` resolves
 * against its transformed <body>, so the overlay sits at the top of the page
 * (viewport-tall) rather than following the scroll. `absolute` inside the page
 * frame reproduces that.
 */
export default function Modal({
  header,
  children,
  okText = 'OK',
  cancelText = 'Cancel',
  hideCancel = false,
  onOk,
  onCancel,
}: ModalProps) {
  return (
    <div className="absolute top-0 left-0 z-1 h-screen w-full overflow-auto bg-black/40">
      <div
        role="dialog"
        aria-modal="true"
        className="absolute top-[50vh] w-[94%] max-w-120 translate-x-[3%] -translate-y-1/2 rounded-[2px] border border-[#ababab] bg-[#fefefe] shadow-[0_3px_6px_-4px_rgba(0,0,0,0.12),0_6px_16px_0_rgba(0,0,0,0.08),0_9px_28px_8px_rgba(0,0,0,0.05)]"
      >
        <div className="border-b border-[#eee] px-5 py-4 text-sm leading-[22px] font-semibold">{header}</div>
        <div className="p-5 text-xs leading-[1.5715] max-[320px]:text-[11px]">{children}</div>
        <div className="flex justify-end border-t border-[#eee] px-5 py-2">
          {!hideCancel && (
            <button type="button" onClick={onCancel} className={`${nativeButton} border border-[#d9d9d9] bg-white text-black/85`}>
              {cancelText}
            </button>
          )}
          <button type="button" onClick={onOk} className={`${nativeButton} h-[30px] border-0 bg-accent text-white`}>
            {okText}
          </button>
        </div>
      </div>
    </div>
  )
}
