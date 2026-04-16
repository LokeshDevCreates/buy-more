export default function Logo({ size = 'md', className = '' }) {
  const sizes = { sm: { text: 20, sub: 9, width: 110 }, md: { text: 26, sub: 11, width: 140 }, lg: { text: 36, sub: 14, width: 190 } }
  const s = sizes[size] || sizes.md
  return (
    <svg width={s.width} height={s.text + 10} viewBox={`0 0 ${s.width} ${s.text + 10}`} fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <text
        x="0"
        y={s.text}
        fontFamily="Syne, sans-serif"
        fontWeight="800"
        fontSize={s.text}
        fill="url(#logoGrad)"
        letterSpacing="-0.5"
      >
        BUY
      </text>
      <text
        x={s.text * 1.75}
        y={s.text}
        fontFamily="Syne, sans-serif"
        fontWeight="400"
        fontSize={s.text}
        fill="#F5F5F5"
        letterSpacing="-0.5"
      >
        MORE
      </text>
      <defs>
        <linearGradient id="logoGrad" x1="0" y1="0" x2="100%" y2="0">
          <stop offset="0%" stopColor="#E8C547" />
          <stop offset="100%" stopColor="#FF6B35" />
        </linearGradient>
      </defs>
    </svg>
  )
}
