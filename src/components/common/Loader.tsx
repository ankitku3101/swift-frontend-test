interface LoaderProps {
  text: string
}

const RING_DELAYS = ['-0.45s', '-0.3s', '-0.15s', '0s']

/** Full-screen white page with the accent spinner. */
export default function Loader({ text }: LoaderProps) {
  return (
    <div className="flex h-dvh items-center justify-center bg-white text-center">
      <div>
        <div className="relative inline-block size-[70px]">
          {RING_DELAYS.map((delay) => (
            <div
              key={delay}
              className="absolute m-[5px] size-16 animate-loader-spin rounded-full border-5 border-transparent border-t-accent"
              style={{ animationDelay: delay }}
            />
          ))}
        </div>
        <div className="mt-5 text-[19px] text-page">{text}</div>
      </div>
    </div>
  )
}
