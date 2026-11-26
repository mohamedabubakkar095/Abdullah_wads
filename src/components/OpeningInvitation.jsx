import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, MailOpen } from 'lucide-react'
import { weddingData } from '../data/weddingData'
import Bismillah from './Bismillah'
import {
  FloralCorner,
  GoldDivider,
  GoldParticles,
  IslamicArchCrest,
  IslamicPatternBg,
} from './OrnamentalAssets'

export default function OpeningInvitation({ isOpen, onOpen, onStartAudio }) {
  const [isOpening, setIsOpening] = useState(false)

  const handleOpenClick = () => {
    if (isOpening) return
    setIsOpening(true)
    onStartAudio?.()
    setTimeout(() => {
      onOpen()
    }, 850)
  }

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          key="opening-invitation"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.04,
            filter: 'blur(6px)',
            transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-islamic-navy px-4 py-8"
          role="dialog"
          aria-modal="true"
          aria-label="Wedding Invitation Cover"
        >
          {/* Animated Royal Gate Panels */}
          <motion.div
            aria-hidden="true"
            animate={isOpening ? { x: '-100%', opacity: 0.2 } : { x: '0%', opacity: 1 }}
            transition={{ duration: 0.85, ease: [0.65, 0, 0.35, 1] }}
            className="pointer-events-none fixed inset-y-0 left-0 w-1/2 border-r border-gold/25 bg-navy-deep/40"
          />
          <motion.div
            aria-hidden="true"
            animate={isOpening ? { x: '100%', opacity: 0.2 } : { x: '0%', opacity: 1 }}
            transition={{ duration: 0.85, ease: [0.65, 0, 0.35, 1] }}
            className="pointer-events-none fixed inset-y-0 right-0 w-1/2 border-l border-gold/25 bg-navy-deep/40"
          />

          <IslamicPatternBg color="#D6B66F" opacity={0.07} />
          <GoldParticles count={16} />

          {/* Main Invitation Envelope Card */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={
              isOpening
                ? { opacity: 0, scale: 1.08, y: -16 }
                : { opacity: 1, y: 0, scale: 1 }
            }
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-xl rounded-2xl border border-gold/45 bg-navy/90 px-6 py-10 sm:px-12 sm:py-14 text-center shadow-gold-card backdrop-blur-md"
          >
            {/* Ornamental Gold Corners */}
            <FloralCorner
              position="top-left"
              variant="gold"
              className="absolute top-2 left-2 h-20 w-20 sm:h-28 sm:w-28"
            />
            <FloralCorner
              position="top-right"
              variant="gold"
              className="absolute top-2 right-2 h-20 w-20 sm:h-28 sm:w-28"
            />
            <FloralCorner
              position="bottom-left"
              variant="gold"
              className="absolute bottom-2 left-2 h-20 w-20 sm:h-28 sm:w-28"
            />
            <FloralCorner
              position="bottom-right"
              variant="gold"
              className="absolute bottom-2 right-2 h-20 w-20 sm:h-28 sm:w-28"
            />

            <div className="relative z-10 flex flex-col items-center">
              <IslamicArchCrest variant="gold" className="mb-3" />

              <Bismillah size="md" showTranslation={true} className="mb-6" />

              <GoldDivider variant="gold" className="mb-6" />

              <p className="text-xs sm:text-sm uppercase tracking-[0.28em] text-gold/90 font-medium">
                {weddingData.couple.tagline}
              </p>

              <div className="mt-5 space-y-2">
                <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-wide text-gold-foil">
                  {weddingData.couple.groom.name}
                </h1>

                <p className="font-serif italic text-xl sm:text-2xl text-gold-pale/90">
                  {weddingData.couple.connector}
                </p>

                <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-wide text-gold-foil">
                  {weddingData.couple.bride.name}
                </h2>
              </div>

              <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-gold/35 bg-navy-deep/65 px-5 py-2 text-xs sm:text-sm tracking-[0.16em] uppercase text-gold-light">
                <Sparkles className="h-3.5 w-3.5 text-gold" />
                <span>{weddingData.ceremony.dateDisplay}</span>
              </div>

              <motion.button
                type="button"
                onClick={handleOpenClick}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="mt-8 inline-flex items-center justify-center gap-2.5 rounded-full bg-gold-gradient px-8 py-3.5 text-sm sm:text-base font-semibold tracking-wider text-navy-deep shadow-gold-glow transition-all hover:brightness-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-light"
              >
                <MailOpen className="h-4 w-4 sm:h-5 sm:w-5" />
                <span>Open Invitation</span>
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

