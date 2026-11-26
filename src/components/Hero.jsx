import React from 'react'
import { motion } from 'framer-motion'
import { Calendar, Clock, MapPin, ChevronDown } from 'lucide-react'
import { weddingData } from '../data/weddingData'
import Bismillah from './Bismillah'
import {
  FloralCorner,
  GoldDivider,
  GoldParticles,
  IslamicArchCrest,
  IslamicPatternBg,
} from './OrnamentalAssets'

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-islamic-navy px-4 pt-24 pb-16 sm:px-6"
    >
      <IslamicPatternBg color="#D6B66F" opacity={0.075} />
      <GoldParticles count={18} />

      {/* Outer Frame Decorative Corners */}
      <FloralCorner
        position="top-left"
        variant="gold"
        className="hidden sm:block absolute top-16 left-4 lg:left-10 h-32 w-32 lg:h-44 lg:w-44 opacity-75"
      />
      <FloralCorner
        position="top-right"
        variant="gold"
        className="hidden sm:block absolute top-16 right-4 lg:right-10 h-32 w-32 lg:h-44 lg:w-44 opacity-75"
      />
      <FloralCorner
        position="bottom-left"
        variant="gold"
        className="hidden sm:block absolute bottom-4 left-4 lg:left-10 h-32 w-32 lg:h-44 lg:w-44 opacity-75"
      />
      <FloralCorner
        position="bottom-right"
        variant="gold"
        className="hidden sm:block absolute bottom-4 right-4 lg:right-10 h-32 w-32 lg:h-44 lg:w-44 opacity-75"
      />

      {/* Central Royal Navy & Gold Arch Frame */}
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-3xl rounded-[2rem] border border-gold/40 bg-navy/80 px-5 py-10 sm:px-12 sm:py-14 text-center shadow-gold-card backdrop-blur-sm"
      >
        {/* Subtle inner border */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 rounded-[1.5rem] border border-gold/20"
        />

        {/* Mobile corners inside card */}
        <FloralCorner
          position="top-left"
          variant="gold"
          className="sm:hidden absolute top-2 left-2 h-16 w-16 opacity-80"
        />
        <FloralCorner
          position="top-right"
          variant="gold"
          className="sm:hidden absolute top-2 right-2 h-16 w-16 opacity-80"
        />

        <div className="relative z-10 flex flex-col items-center">
          <IslamicArchCrest variant="gold" className="mb-3" />

          <Bismillah size="lg" showTranslation={false} className="mb-4" />

          <p className="text-xs sm:text-sm uppercase tracking-[0.26em] text-gold-light/90">
            {weddingData.couple.heroLead}
          </p>

          <GoldDivider variant="gold" className="my-5" />

          {/* Couple Names */}
          <div className="space-y-2 sm:space-y-3">
            <h1 className="font-display text-3xl sm:text-5xl md:text-6xl font-bold uppercase tracking-[0.06em] text-gold-foil leading-tight">
              {weddingData.couple.groom.name}
            </h1>

            <p className="font-serif italic text-xl sm:text-3xl text-gold-pale/90">
              {weddingData.couple.connector}
            </p>

            <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-bold uppercase tracking-[0.06em] text-gold-foil leading-tight">
              {weddingData.couple.bride.name}
            </h2>
          </div>

          <p className="mt-5 font-serif italic text-base sm:text-xl text-ivory/85">
            “{weddingData.couple.heroSubtitle}”
          </p>

          <GoldDivider variant="gold" className="my-6" />

          {/* Date, Time & Venue Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 w-full max-w-2xl text-ivory/90">
            <div className="flex flex-col items-center justify-center rounded-xl border border-gold/25 bg-navy-deep/55 px-4 py-3.5">
              <Calendar className="h-4 w-4 text-gold mb-1.5" />
              <span className="text-xs uppercase tracking-[0.15em] text-gold/80">
                Date
              </span>
              <span className="mt-0.5 font-serif text-base sm:text-lg text-ivory">
                {weddingData.ceremony.dateDisplay}
              </span>
            </div>

            <div className="flex flex-col items-center justify-center rounded-xl border border-gold/25 bg-navy-deep/55 px-4 py-3.5">
              <Clock className="h-4 w-4 text-gold mb-1.5" />
              <span className="text-xs uppercase tracking-[0.15em] text-gold/80">
                Time
              </span>
              <span className="mt-0.5 font-serif text-base sm:text-lg text-ivory">
                At {weddingData.ceremony.timeDisplay}
              </span>
            </div>

            <div className="flex flex-col items-center justify-center rounded-xl border border-gold/25 bg-navy-deep/55 px-4 py-3.5">
              <MapPin className="h-4 w-4 text-gold mb-1.5" />
              <span className="text-xs uppercase tracking-[0.15em] text-gold/80">
                Venue
              </span>
              <span className="mt-0.5 font-serif text-base sm:text-lg text-ivory">
                {weddingData.venue.name}
              </span>
              <span className="text-xs text-gold-pale/80">
                {weddingData.venue.town} – {weddingData.venue.pinCode}
              </span>
            </div>
          </div>

          <a
            href="#couple"
            className="mt-8 inline-flex flex-col items-center gap-1 text-xs uppercase tracking-[0.2em] text-gold/85 hover:text-gold-light transition-colors"
          >
            <span>Scroll to Explore</span>
            <ChevronDown className="h-4 w-4 animate-bounce" />
          </a>
        </div>
      </motion.div>
    </section>
  )
}

