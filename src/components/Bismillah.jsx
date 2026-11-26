import React from 'react'
import { weddingData } from '../data/weddingData'

/**
 * Reusable Arabic Bismillah calligraphy component with optional English translation.
 * Ensures authentic RTL rendering and elegant serif/calligraphy pairing.
 */
export default function Bismillah({
  variant = 'gold',
  showTranslation = true,
  size = 'md',
  className = '',
}) {
  const sizeClasses = {
    sm: 'text-2xl sm:text-3xl',
    md: 'text-3xl sm:text-4xl md:text-5xl',
    lg: 'text-4xl sm:text-5xl md:text-6xl',
  }

  const arabicColor =
    variant === 'emerald'
      ? 'text-emerald-royal'
      : 'text-gold-light drop-shadow-[0_2px_14px_rgba(214,182,111,0.32)]'

  const translationColor =
    variant === 'emerald' ? 'text-emerald-royal/80' : 'text-gold-pale/85'

  return (
    <div className={`text-center ${className}`}>
      <p
        dir="rtl"
        lang="ar"
        className={`font-arabic leading-relaxed tracking-normal ${sizeClasses[size]} ${arabicColor}`}
      >
        {weddingData.bismillah.arabic}
      </p>
      {showTranslation && (
        <p
          className={`mt-2 text-xs sm:text-sm font-serif italic tracking-wide ${translationColor}`}
        >
          “{weddingData.bismillah.translation}”
        </p>
      )}
    </div>
  )
}

