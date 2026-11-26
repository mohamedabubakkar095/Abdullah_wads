import React from 'react'
import { motion } from 'framer-motion'
import { weddingData } from '../data/weddingData'
import Bismillah from './Bismillah'
import {
  FloralCorner,
  GoldDivider,
  IslamicArchCrest,
  IslamicPatternBg,
} from './OrnamentalAssets'

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-deep py-20 sm:py-24 px-4 sm:px-6 text-center border-t border-gold/25">
      <IslamicPatternBg color="#D6B66F" opacity={0.05} />

      <FloralCorner
        position="top-left"
        variant="gold"
        className="absolute top-3 left-3 h-20 w-20 sm:h-28 sm:w-28 opacity-55"
      />
      <FloralCorner
        position="top-right"
        variant="gold"
        className="absolute top-3 right-3 h-20 w-20 sm:h-28 sm:w-28 opacity-55"
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 mx-auto max-w-2xl space-y-6"
      >
        <IslamicArchCrest variant="gold" />
        <Bismillah size="sm" showTranslation={false} />

        <p className="font-serif italic text-xl sm:text-2xl text-ivory/90 leading-relaxed">
          “{weddingData.closing.prayer}”
        </p>

        <p className="text-sm sm:text-base uppercase tracking-[0.28em] text-gold-light font-semibold">
          {weddingData.closing.gratitude}
        </p>

        <GoldDivider variant="gold" />

        <div className="space-y-1">
          <p className="font-display text-2xl sm:text-4xl font-semibold text-gold-foil">
            {weddingData.closing.coupleNames}
          </p>
          <p className="text-xs sm:text-sm uppercase tracking-[0.22em] text-ivory/70">
            {weddingData.closing.date} · {weddingData.venue.name}
          </p>
        </div>
      </motion.div>
    </footer>
  )
}

