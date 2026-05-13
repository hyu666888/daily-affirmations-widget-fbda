import { useState, useCallback } from 'react'

const AFFIRMATIONS = [
  "I am worthy of love and belonging.",
  "I trust myself to make the right decisions.",
  "Every day I grow stronger and wiser.",
  "I am enough, exactly as I am.",
  "My potential is limitless.",
  "I radiate confidence, warmth, and grace.",
  "I am surrounded by love and support.",
  "I choose joy and peace in every moment.",
  "I am proud of how far I've come.",
  "Good things flow to me naturally.",
  "I deserve happiness and fulfillment.",
  "I am becoming the best version of myself.",
]

function CopyIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  )
}

function pickNext(current: number): number {
  if (AFFIRMATIONS.length === 1) return 0
  let next = current
  while (next === current) {
    next = Math.floor(Math.random() * AFFIRMATIONS.length)
  }
  return next
}

export default function App() {
  const [index, setIndex] = useState(0)
  const [visible, setVisible] = useState(true)
  const [copied, setCopied] = useState(false)

  const nextAffirmation = useCallback(() => {
    setVisible(false)
    setTimeout(() => {
      setIndex(prev => pickNext(prev))
      setVisible(true)
    }, 280)
  }, [])

  const copyToClipboard = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(AFFIRMATIONS[index])
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // fallback for older browsers
      const el = document.createElement('textarea')
      el.value = AFFIRMATIONS[index]
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      document.body.removeChild(el)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }, [index])

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center p-5"
      style={{
        background: 'linear-gradient(135deg, #ffe8d5 0%, #fdd5df 50%, #f9c6d0 100%)',
      }}
    >
      {/* Decorative blobs */}
      <div
        aria-hidden
        className="pointer-events-none fixed top-[-80px] left-[-60px] w-64 h-64 rounded-full opacity-30 blur-3xl"
        style={{ background: '#ffb380' }}
      />
      <div
        aria-hidden
        className="pointer-events-none fixed bottom-[-60px] right-[-40px] w-56 h-56 rounded-full opacity-25 blur-3xl"
        style={{ background: '#f3a0b3' }}
      />

      {/* Card */}
      <div
        className="relative w-full max-w-sm rounded-3xl px-8 py-12 flex flex-col items-center gap-10 shadow-xl"
        style={{
          background: 'rgba(255, 255, 255, 0.65)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          border: '1px solid rgba(255, 255, 255, 0.8)',
        }}
      >
        {/* Copy button */}
        <button
          onClick={copyToClipboard}
          aria-label={copied ? 'Copied!' : 'Copy affirmation'}
          title={copied ? 'Copied!' : 'Copy to clipboard'}
          className="absolute top-4 right-4 p-2 rounded-full transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blush-400"
          style={{
            background: 'rgba(255,255,255,0.8)',
            color: copied ? '#c2566a' : '#d4879a',
          }}
        >
          <span className={`block transition-transform duration-200 ${copied ? 'scale-110' : ''}`}>
            {copied ? <CheckIcon /> : <CopyIcon />}
          </span>
        </button>

        {/* Tiny label */}
        <p className="text-xs font-medium tracking-widest uppercase text-blush-400 select-none">
          Daily Affirmation
        </p>

        {/* Affirmation text */}
        <p
          className="font-serif text-center text-xl leading-relaxed select-none transition-opacity duration-300"
          style={{
            color: '#7a3346',
            opacity: visible ? 1 : 0,
            minHeight: '5rem',
          }}
        >
          {AFFIRMATIONS[index]}
        </p>

        {/* Next button */}
        <button
          onClick={nextAffirmation}
          className="px-9 py-3 rounded-full text-white text-sm font-semibold tracking-wide shadow-md transition-all duration-200 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-blush-400"
          style={{
            background: 'linear-gradient(135deg, #ffb380 0%, #e8718e 100%)',
            boxShadow: '0 4px 14px rgba(232, 113, 142, 0.35)',
          }}
          onMouseEnter={e => {
            ;(e.currentTarget as HTMLButtonElement).style.boxShadow =
              '0 6px 20px rgba(232, 113, 142, 0.5)'
            ;(e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-1px)'
          }}
          onMouseLeave={e => {
            ;(e.currentTarget as HTMLButtonElement).style.boxShadow =
              '0 4px 14px rgba(232, 113, 142, 0.35)'
            ;(e.currentTarget as HTMLButtonElement).style.transform = ''
          }}
        >
          Next
        </button>
      </div>

      {/* Footer hint */}
      <p className="mt-8 text-xs text-blush-400/70 select-none">
        {index + 1} of {AFFIRMATIONS.length}
      </p>
    </div>
  )
}
