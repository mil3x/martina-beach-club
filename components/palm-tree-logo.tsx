export function PalmTreeLogo({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Palm tree trunk */}
      <path
        d="M45 85 Q47 70 45 55 Q43 40 45 25"
        stroke="currentColor"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
      />

      {/* Palm fronds */}
      <path
        d="M45 25 Q35 15 25 10 M45 25 Q55 15 75 10 M45 25 Q30 20 15 25 M45 25 Q60 20 85 25 M45 25 Q40 10 35 5 M45 25 Q50 10 65 5"
        stroke="currentColor"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />

      {/* Coconuts */}
      <circle cx="42" cy="30" r="2" fill="currentColor" />
      <circle cx="48" cy="32" r="2" fill="currentColor" />
      <circle cx="45" cy="35" r="2" fill="currentColor" />
    </svg>
  )
}
