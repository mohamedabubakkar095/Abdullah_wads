import React from 'react'
import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { weddingData } from '../data/weddingData'
import {
  FloralCorner,
  GoldDivider,
  IslamicArchCrest,
  IslamicPatternBg,
} from './OrnamentalAssets'

export default function Reception() {
  return (
    <section
      id="reception"
      className="relative overflow-hidden bg-islamic-navy py-16 sm:py-22 px-4 sm:px-6"
    >
      <IslamicPatternBg color="#D6B66F" opacity={0.06} />

      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 mx-auto max-w-3xl rounded-2xl border border-gold/40 bg-navy-deep/70 px-6 py-12 sm:px-12 sm:py-14 text-center shadow-gold-card backdrop-blur-sm"
      >
        <FloralCorner
          position="top-left"
          variant="gold"
          className="absolute top-1.5 left-1.5 h-16 w-16 sm:h-24 sm:w-24 opacity-80"
        />
        <FloralCorner
          position="top-right"
          variant="gold"
          className="absolute top-1.5 right-1.5 h-16 w-16 sm:h-24 sm:w-24 opacity-80"
        />
        <FloralCorner
          position="bottom-left"
          variant="gold"
          className="absolute bottom-1.5 left-1.5 h-16 w-16 sm:h-24 sm:w-24 opacity-80"
        />
        <FloralCorner
          position="bottom-right"
          variant="gold"
          className="absolute bottom-1.5 right-1.5 h-16 w-16 sm:h-24 sm:w-24 opacity-80"
        />

        <div className="relative z-10">
          <IslamicArchCrest variant="gold" className="mb-3" />
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.26em] text-gold/90">
            <Sparkles className="h-3.5 w-3.5 text-gold" />
            <span>Celebration</span>
            <Sparkles className="h-3.5 w-3.5 text-gold" />
          </div>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold text-gold-foil">
            {weddingData.ceremony.receptionNote}
          </h2>
          <GoldDivider variant="gold" className="my-5" />
          <p className="mx-auto max-w-lg font-serif italic text-base sm:text-lg text-ivory/85">
            Following the Nikah Ceremony at {weddingData.venue.name},{' '}
            {weddingData.venue.town}.
          </p>
        </div>
      </motion.div>
    </section>
  )
}

