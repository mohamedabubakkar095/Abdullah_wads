import React from 'react'
import { motion } from 'framer-motion'
import { weddingData } from '../data/weddingData'
import {
  FloralCorner,
  GoldDivider,
  IslamicPatternBg,
} from './OrnamentalAssets'

export default function FamilyInvitation() {
  return (
    <section
      id="compliments"
      className="relative overflow-hidden bg-islamic-ivory py-16 sm:py-22 px-4 sm:px-6 text-navy"
    >
      <IslamicPatternBg color="#174F3C" opacity={0.05} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.65 }}
        className="relative z-10 mx-auto max-w-3xl rounded-2xl border border-emerald-royal/30 bg-ivory px-6 py-12 sm:px-12 sm:py-14 text-center shadow-ivory-card"
      >
        <FloralCorner
          position="top-left"
          variant="emerald"
          className="absolute top-1.5 left-1.5 h-16 w-16 sm:h-24 sm:w-24 opacity-85"
        />
        <FloralCorner
          position="top-right"
          variant="emerald"
          className="absolute top-1.5 right-1.5 h-16 w-16 sm:h-24 sm:w-24 opacity-85"
        />
        <FloralCorner
          position="bottom-left"
          variant="emerald"
          className="absolute bottom-1.5 left-1.5 h-16 w-16 sm:h-24 sm:w-24 opacity-85"
        />
        <FloralCorner
          position="bottom-right"
          variant="emerald"
          className="absolute bottom-1.5 right-1.5 h-16 w-16 sm:h-24 sm:w-24 opacity-85"
        />

        <div className="relative z-10">
          <p className="text-xs sm:text-sm uppercase tracking-[0.28em] font-semibold text-emerald-royal">
            {weddingData.familyInvitation.heading}
          </p>
          <GoldDivider variant="emerald" className="my-4" />
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-navy tracking-wide">
            {weddingData.familyInvitation.text}
          </h2>
        </div>
      </motion.div>
    </section>
  )
}

