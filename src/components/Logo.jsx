export default function Logo() {
  return (
    <span className="flex items-center gap-3" aria-label="AARVAA Architects and Builders">
      <svg width="36" height="36" viewBox="0 0 64 64" aria-hidden="true">
        <rect x="1" y="1" width="62" height="62" fill="none" stroke="#C2A477" strokeWidth="2" />
        <path d="M14 50 32 14l18 36h-7L32 28 21 50z" fill="#C2A477" />
        <rect x="25" y="41" width="14" height="3.5" fill="#C2A477" />
      </svg>
      <span className="leading-none">
        <span className="block font-serif text-2xl font-semibold tracking-[0.18em]" style={{ color: '#FFFFFF' }}>
          AARVAA
        </span>
        <span className="mt-1 block text-[9px] font-label font-medium uppercase tracking-[0.28em]" style={{ color: '#C2A477' }}>
          Architects &amp; Builders
        </span>
      </span>
    </span>
  )
}
