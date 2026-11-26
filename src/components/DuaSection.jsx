import React from 'react'
import { motion } from 'framer-motion'
import { BookOpen, Sparkles } from 'lucide-react'
import { weddingData } from '../data/weddingData'
import {
  FloralCorner,
  GoldDivider,
  IslamicArchCrest,
  IslamicPatternBg,
} from './OrnamentalAssets'

export default function DuaSection() {
  const { nikah, quranic } = weddingData.duas

  return (
    <section
      id="duas"
      className="relative overflow-hidden bg-islamic-navy py-20 sm:py-28 px-4 sm:px-6 text-ivory border-y border-gold/25"
    >
      <IslamicPatternBg color="#D6B66F" opacity={0.07} />

      <div className="relative z-10 mx-auto max-w-4xl space-y-10 sm:space-y-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="text-center"
        >
          <IslamicArchCrest variant="gold" className="mb-3" />
          <p className="text-xs sm:text-sm uppercase tracking-[0.28em] text-gold/90">
            Sacred Supplications
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-gold-foil">
            Nikah &amp; Quranic Duas
          </h2>
          <GoldDivider variant="gold" className="mt-4" />
        </motion.div>

        {/* Card 1: Nikah Dua */}
        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-[2rem] border border-gold/45 bg-navy-deep/80 px-5 py-10 sm:px-12 sm:py-14 text-center shadow-gold-card backdrop-blur-sm"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 rounded-[1.5rem] border border-gold/20"
          />
          <FloralCorner
            position="top-left"
            variant="gold"
            className="absolute top-2 left-2 h-16 w-16 sm:h-24 sm:w-24 opacity-80"
          />
          <FloralCorner
            position="top-right"
            variant="gold"
            className="absolute top-2 right-2 h-16 w-16 sm:h-24 sm:w-24 opacity-80"
          />
          <FloralCorner
            position="bottom-left"
            variant="gold"
            className="absolute bottom-2 left-2 h-16 w-16 sm:h-24 sm:w-24 opacity-80"
          />
          <FloralCorner
            position="bottom-right"
            variant="gold"
            className="absolute bottom-2 right-2 h-16 w-16 sm:h-24 sm:w-24 opacity-80"
          />

          <div className="relative z-10 space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/35 bg-navy/75 px-4 py-1 text-xs uppercase tracking-[0.22em] text-gold-light">
              <Sparkles className="h-3.5 w-3.5 text-gold" />
              <span>{nikah.title}</span>
            </span>

            <p
              dir="rtl"
              lang="ar"
              className="font-arabic text-2xl sm:text-4xl md:text-[2.65rem] leading-[2.1] sm:leading-[2.15] text-gold-light drop-shadow-[0_2px_14px_rgba(214,182,111,0.28)] px-1 sm:px-4"
            >
              {nikah.arabic}
            </p>

            <GoldDivider variant="gold" />

            <div className="mx-auto max-w-2xl space-y-3">
              <p className="font-serif italic text-base sm:text-xl text-gold-pale/95 leading-relaxed">
                {nikah.transliteration}
              </p>
              <p className="text-sm sm:text-base text-ivory/85 leading-relaxed">
                “{nikah.meaning}”
              </p>
              <p className="pt-1 text-xs uppercase tracking-[0.22em] text-gold/85 font-semibold">
                {nikah.reference}
              </p>
            </div>
          </div>
        </motion.article>

        {/* Card 2: Quranic Dua */}
        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative overflow-hidden rounded-[2rem] border border-gold/45 bg-navy-deep/80 px-5 py-10 sm:px-12 sm:py-14 text-center shadow-gold-card backdrop-blur-sm"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 rounded-[1.5rem] border border-gold/20"
          />
          <FloralCorner
            position="top-left"
            variant="gold"
            className="absolute top-2 left-2 h-16 w-16 sm:h-24 sm:w-24 opacity-80"
          />
          <FloralCorner
            position="top-right"
            variant="gold"
            className="absolute top-2 right-2 h-16 w-16 sm:h-24 sm:w-24 opacity-80"
          />
          <FloralCorner
            position="bottom-left"
            variant="gold"
            className="absolute bottom-2 left-2 h-16 w-16 sm:h-24 sm:w-24 opacity-80"
          />
          <FloralCorner
            position="bottom-right"
            variant="gold"
            className="absolute bottom-2 right-2 h-16 w-16 sm:h-24 sm:w-24 opacity-80"
          />

          <div className="relative z-10 space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/35 bg-navy/75 px-4 py-1 text-xs uppercase tracking-[0.22em] text-gold-light">
              <BookOpen className="h-3.5 w-3.5 text-gold" />
              <span>{quranic.reference}</span>
            </span>

            <p
              dir="rtl"
              lang="ar"
              className="font-arabic text-2xl sm:text-4xl md:text-[2.65rem] leading-[2.1] sm:leading-[2.15] text-gold-light drop-shadow-[0_2px_14px_rgba(214,182,111,0.28)] px-1 sm:px-4"
            >
              {quranic.arabic}
            </p>

            <GoldDivider variant="gold" />

            <div className="mx-auto max-w-2xl space-y-2.5">
              <p className="text-sm sm:text-base text-ivory/90 leading-relaxed">
                “{quranic.translation}”
              </p>
              <p className="pt-1 text-xs uppercase tracking-[0.22em] text-gold/85 font-semibold">
                {quranic.reference}
              </p>
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  )
}
