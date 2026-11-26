import React from 'react'
import { motion } from 'framer-motion'
import {
  Calendar,
  Clock,
  ExternalLink,
  MapPin,
  MoonStar,
} from 'lucide-react'
import { weddingData } from '../data/weddingData'
import {
  FloralCorner,
  GoldDivider,
  IslamicArchCrest,
  IslamicPatternBg,
} from './OrnamentalAssets'

export default function NikahDetails() {
  return (
    <section
      id="nikah"
      className="relative overflow-hidden bg-islamic-ivory py-20 sm:py-28 px-4 sm:px-6 text-navy"
    >
      <IslamicPatternBg color="#174F3C" opacity={0.05} />

      <div className="relative z-10 mx-auto max-w-3xl space-y-10 sm:space-y-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="text-center"
        >
          <IslamicArchCrest variant="emerald" className="mb-3" />
          <p className="text-xs sm:text-sm uppercase tracking-[0.28em] font-semibold text-emerald-royal">
            Sacred Union Ceremony
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold text-navy">
            {weddingData.ceremony.event}
          </h2>
          <GoldDivider variant="emerald" className="mt-4" />
        </motion.div>

        {/* Nikah Ceremony Card */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75 }}
          className="relative overflow-hidden rounded-[2rem] border border-gold/55 bg-islamic-navy px-6 py-10 sm:px-12 sm:py-14 text-center text-ivory shadow-gold-card"
        >
          <IslamicPatternBg color="#D6B66F" opacity={0.06} />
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

          <div className="relative z-10 space-y-6">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-navy-deep/70 px-4 py-1.5 text-xs uppercase tracking-[0.22em] text-gold-light">
                <MoonStar className="h-3.5 w-3.5 text-gold" />
                <span>Hijri Date: {weddingData.ceremony.hijriDate}</span>
              </span>
              <h3 className="mt-4 font-display text-3xl sm:text-4xl font-semibold text-gold-foil">
                {weddingData.ceremony.event}
              </h3>
            </div>

            <GoldDivider variant="gold" />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left max-w-xl mx-auto">
              <div className="flex items-start gap-3.5 rounded-xl border border-gold/25 bg-navy-deep/60 p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-navy text-gold-light">
                  <Calendar className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-gold/80">
                    Date
                  </p>
                  <p className="mt-0.5 font-serif text-lg sm:text-xl text-ivory">
                    {weddingData.ceremony.dateDisplay}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-xl border border-gold/25 bg-navy-deep/60 p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-navy text-gold-light">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-gold/80">
                    Time
                  </p>
                  <p className="mt-0.5 font-serif text-lg sm:text-xl text-ivory">
                    {weddingData.ceremony.timeDisplay}
                  </p>
                </div>
              </div>
            </div>

            <div className="max-w-xl mx-auto flex flex-col items-center rounded-xl border border-gold/25 bg-navy-deep/60 p-5 text-center">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 bg-navy text-gold-light mb-2.5">
                <MapPin className="h-5 w-5" />
              </div>
              <p className="text-xs uppercase tracking-[0.18em] text-gold/80">
                Venue
              </p>
              <p className="mt-1 font-serif text-xl sm:text-2xl text-ivory">
                {weddingData.venue.name}
              </p>
              <p className="mt-1 text-xs sm:text-sm text-gold-pale/85 max-w-md leading-relaxed">
                {weddingData.venue.address}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Responsive Google Maps Embed Section */}
        <motion.div
          id="location"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75 }}
          className="relative overflow-hidden rounded-[2rem] border border-gold/50 bg-islamic-navy p-5 sm:p-8 text-center text-ivory shadow-gold-card"
        >
          <IslamicPatternBg color="#D6B66F" opacity={0.05} />

          <div className="relative z-10 space-y-5">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-gold/90">
                Venue Map &amp; Navigation
              </p>
              <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold text-gold-foil">
                {weddingData.venue.name}
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-ivory/80">
                {weddingData.venue.address}
              </p>
            </div>

            <div className="overflow-hidden rounded-2xl border border-gold/40 bg-navy-deep shadow-inner aspect-[4/3] sm:aspect-[16/9]">
              <iframe
                title={`${weddingData.venue.name} — Google Maps`}
                src={weddingData.venue.googleMapsEmbedUrl}
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>

            <div className="flex justify-center pt-1">
              <a
                href={weddingData.venue.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-gold/60 bg-navy-deep/85 px-7 py-3 text-sm font-semibold tracking-wide text-gold-light hover:bg-gold/15 transition-colors"
              >
                <ExternalLink className="h-4 w-4 text-gold" />
                <span>Open in Google Maps</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
