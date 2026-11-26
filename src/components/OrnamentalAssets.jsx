import React from 'react'

/**
 * Subtle repeating 8-point Islamic geometric lattice background.
 */
export function IslamicPatternBg({
  color = '#D6B66F',
  opacity = 0.06,
  className = '',
}) {
  const patternId = React.useId()

  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern
          id={patternId}
          width="80"
          height="80"
          patternUnits="userSpaceOnUse"
        >
          <g fill="none" stroke={color} strokeWidth="0.75" opacity={opacity}>
            {/* 8-point Rub el Hizb star */}
            <rect x="20" y="20" width="40" height="40" />
            <rect
              x="20"
              y="20"
              width="40"
              height="40"
              transform="rotate(45 40 40)"
            />
            <circle cx="40" cy="40" r="10" />
            <path d="M40 0 L40 12 M40 68 L40 80 M0 40 L12 40 M68 40 L80 40" />
            <path d="M0 0 L14 14 M80 0 L66 14 M0 80 L14 66 M80 80 L66 66" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  )
}

/**
 * Ornate floral & arabesque corner piece inspired by royal Islamic invitation cards.
 * Supports gold (Design A) and emerald-green (Design B) palettes.
 */
export function FloralCorner({
  position = 'top-left',
  variant = 'gold',
  className = '',
}) {
  const strokeMain = variant === 'emerald' ? '#174F3C' : '#D6B66F'
  const strokeAccent = variant === 'emerald' ? '#B59247' : '#EBD59E'

  const rotationMap = {
    'top-left': 'rotate-0',
    'top-right': 'scale-x-[-1]',
    'bottom-left': 'scale-y-[-1]',
    'bottom-right': 'scale-x-[-1] scale-y-[-1]',
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 180"
      className={`pointer-events-none select-none ${rotationMap[position]} ${className}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Outer framing lines */}
      <path
        d="M12 168 V24 C12 17 17 12 24 12 H168"
        stroke={strokeMain}
        strokeWidth="1.6"
        opacity="0.85"
      />
      <path
        d="M22 158 V30 C22 25 25 22 30 22 H158"
        stroke={strokeAccent}
        strokeWidth="0.9"
        opacity="0.65"
      />
      {/* Corner rosette */}
      <circle cx="34" cy="34" r="10" stroke={strokeMain} strokeWidth="1.2" />
      <circle cx="34" cy="34" r="4" fill={strokeAccent} opacity="0.8" />
      <path
        d="M34 18 C37 24 37 28 34 34 C31 28 31 24 34 18 Z"
        fill={strokeMain}
        opacity="0.7"
      />
      <path
        d="M18 34 C24 37 28 37 34 34 C28 31 24 31 18 34 Z"
        fill={strokeMain}
        opacity="0.7"
      />
      {/* Sweeping floral vines */}
      <path
        d="M44 30 C74 16 108 32 134 22 C146 17 154 21 160 28"
        stroke={strokeMain}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M30 44 C16 74 32 108 22 134 C17 146 21 154 28 160"
        stroke={strokeMain}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Botanical leaves & buds along horizontal vine */}
      <path
        d="M72 24 C78 14 90 14 94 24 C86 28 78 28 72 24 Z"
        stroke={strokeAccent}
        strokeWidth="1"
        fill={strokeMain}
        fillOpacity="0.18"
      />
      <path
        d="M108 26 C115 16 127 18 128 28 C120 31 112 30 108 26 Z"
        stroke={strokeMain}
        strokeWidth="1"
        fill={strokeAccent}
        fillOpacity="0.22"
      />
      <circle cx="144" cy="22" r="3" fill={strokeAccent} opacity="0.85" />
      {/* Botanical leaves & buds along vertical vine */}
      <path
        d="M24 72 C14 78 14 90 24 94 C28 86 28 78 24 72 Z"
        stroke={strokeAccent}
        strokeWidth="1"
        fill={strokeMain}
        fillOpacity="0.18"
      />
      <path
        d="M26 108 C16 115 18 127 28 128 C31 120 30 112 26 108 Z"
        stroke={strokeMain}
        strokeWidth="1"
        fill={strokeAccent}
        fillOpacity="0.22"
      />
      <circle cx="22" cy="144" r="3" fill={strokeAccent} opacity="0.85" />
      {/* Inner delicate arabesque curl */}
      <path
        d="M44 44 C56 44 64 52 60 62 C57 68 48 67 48 60 C48 55 54 53 58 56"
        stroke={strokeAccent}
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.8"
      />
    </svg>
  )
}

/**
 * Symmetrical fine ornamental divider with central Islamic floral medallion.
 */
export function GoldDivider({ variant = 'gold', className = '' }) {
  const color = variant === 'emerald' ? '#174F3C' : '#D6B66F'
  const accent = variant === 'emerald' ? '#B59247' : '#EBD59E'

  return (
    <div
      className={`flex items-center justify-center gap-3 w-full max-w-md mx-auto ${className}`}
      aria-hidden="true"
    >
      <div
        className="h-px flex-1"
        style={{
          background: `linear-gradient(to right, transparent, ${color})`,
          opacity: 0.7,
        }}
      />
      <svg width="44" height="22" viewBox="0 0 44 22" fill="none">
        <path
          d="M2 11 H13 M31 11 H42"
          stroke={color}
          strokeWidth="1"
          opacity="0.8"
        />
        <path
          d="M22 2 L27 11 L22 20 L17 11 Z"
          stroke={color}
          strokeWidth="1.2"
          fill={accent}
          fillOpacity="0.2"
        />
        <circle cx="22" cy="11" r="2.5" fill={accent} />
        <circle cx="11" cy="11" r="1.5" fill={color} opacity="0.8" />
        <circle cx="33" cy="11" r="1.5" fill={color} opacity="0.8" />
      </svg>
      <div
        className="h-px flex-1"
        style={{
          background: `linear-gradient(to left, transparent, ${color})`,
          opacity: 0.7,
        }}
      />
    </div>
  )
}

/**
 * Islamic pointed Mihrab arch silhouette used atop luxury frames and cards.
 */
export function IslamicArchCrest({ variant = 'gold', className = '' }) {
  const stroke = variant === 'emerald' ? '#174F3C' : '#D6B66F'
  const accent = variant === 'emerald' ? '#B59247' : '#EBD59E'

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 320 76"
      className={`w-56 sm:w-72 mx-auto select-none ${className}`}
      fill="none"
    >
      <path
        d="M16 70 C58 70 118 46 160 12 C202 46 262 70 304 70"
        stroke={stroke}
        strokeWidth="1.5"
        opacity="0.85"
      />
      <path
        d="M36 70 C74 70 124 50 160 22 C196 50 246 70 284 70"
        stroke={accent}
        strokeWidth="0.85"
        opacity="0.6"
      />
      {/* Top finial / crescent-star */}
      <circle cx="160" cy="11" r="4" fill={accent} />
      <path
        d="M160 2 V7 M148 16 C153 12 167 12 172 16"
        stroke={stroke}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <circle cx="96" cy="54" r="2.2" fill={stroke} opacity="0.7" />
      <circle cx="224" cy="54" r="2.2" fill={stroke} opacity="0.7" />
    </svg>
  )
}

/**
 * Ambient subtle golden dust sparkles for royal depth.
 */
export function GoldParticles({ count = 14 }) {
  const particles = React.useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: `${(i * 73 + 11) % 96}%`,
        top: `${(i * 47 + 7) % 92}%`,
        size: (i % 3) + 2,
        delay: `${(i % 5) * 0.9}s`,
        duration: `${5 + (i % 4) * 1.6}s`,
      })),
    [count]
  )

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {particles.map((p) => (
        <span
          key={p.id}
          className="absolute rounded-full bg-gold-light/40 animate-float-slow"
          style={{
            left: p.left,
            top: p.top,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDelay: p.delay,
            animationDuration: p.duration,
            boxShadow: '0 0 10px rgba(235, 213, 158, 0.55)',
          }}
        />
      ))}
    </div>
  )
}

