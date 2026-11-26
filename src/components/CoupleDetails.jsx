import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { GraduationCap, HeartHandshake } from 'lucide-react'
import { weddingData } from '../data/weddingData'
import {
  FloralCorner,
  GoldDivider,
  IslamicArchCrest,
  IslamicPatternBg,
} from './OrnamentalAssets'

function PortraitFrame({ person, accent }) {
  const [imgFailed, setImgFailed] = useState(false)
  const initials = person.name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')

  return (
    <div className="relative mx-auto mb-6 h-40 w-40 sm:h-44 sm:w-44">
      <div
        className={`absolute inset-0 rounded-full border-2 ${
          accent === 'emerald' ? 'border-emerald-royal/60' : 'border-gold-dark/70'
        } p-1.5`}
      >
        <div className="h-full w-full overflow-hidden rounded-full border border-gold/50 bg-gradient-to-br from-navy via-navy-rich to-emerald-deep flex items-center justify-center">
          {!imgFailed && person.portraitUrl ? (
            <img
              src={person.portraitUrl}
              alt={`${person.name} portrait`}
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover"
              loading="lazy"
            />
          ) : (
            <div className="flex flex-col items-center justify-center text-center px-3">
              <span className="font-display text-3xl sm:text-4xl font-semibold text-gold-light tracking-wider">
                {initials}
              </span>
              <span className="mt-1 text-[10px] uppercase tracking-[0.18em] text-gold/75">
                {person.role}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function ProfileCard({ person, delay = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden rounded-2xl border border-emerald-royal/30 bg-ivory px-6 py-10 sm:px-10 sm:py-12 text-center shadow-ivory-card"
    >
      {/* Design B: Ivory + Emerald Green floral borders */}
      <FloralCorner
        position="top-left"
        variant="emerald"
        className="absolute top-1.5 left-1.5 h-20 w-20 sm:h-24 sm:w-24 opacity-85"
      />
      <FloralCorner
        position="top-right"
        variant="emerald"
        className="absolute top-1.5 right-1.5 h-20 w-20 sm:h-24 sm:w-24 opacity-85"
      />
      <FloralCorner
        position="bottom-left"
        variant="emerald"
        className="absolute bottom-1.5 left-1.5 h-20 w-20 sm:h-24 sm:w-24 opacity-85"
      />
      <FloralCorner
        position="bottom-right"
        variant="emerald"
        className="absolute bottom-1.5 right-1.5 h-20 w-20 sm:h-24 sm:w-24 opacity-85"
      />

      <div className="relative z-10">
        <span className="inline-block rounded-full border border-emerald-royal/30 bg-emerald-royal/5 px-4 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-emerald-royal">
          {person.role}
        </span>

        <div className="mt-6">
          <PortraitFrame person={person} accent="emerald" />
        </div>

        <h3 className="font-display text-3xl sm:text-4xl font-bold text-navy tracking-wide">
          {person.name}
        </h3>

        {person.qualification && (
          <div className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-medium text-emerald-royal">
            <GraduationCap className="h-4 w-4" />
            <span>{person.qualification}</span>
          </div>
        )}

        <GoldDivider variant="emerald" className="my-5" />

        <div className="space-y-4 text-sm sm:text-base text-navy/85 leading-relaxed">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-emerald-royal/80 font-semibold">
              {person.grandparentLabel}
            </p>
            <p className="mt-1 font-serif text-lg sm:text-xl font-medium text-navy">
              {person.grandparentsShort}
            </p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-emerald-royal/80 font-semibold">
              {person.parentLabel}
            </p>
            <p className="mt-1 font-serif text-lg sm:text-xl font-medium text-navy">
              {person.parentsShort}
            </p>
          </div>
        </div>
      </div>
    </motion.article>
  )
}

export default function CoupleDetails() {
  return (
    <section
      id="couple"
      className="relative overflow-hidden bg-islamic-ivory py-20 sm:py-28 px-4 sm:px-6 text-navy"
    >
      {/* Design B background pattern */}
      <IslamicPatternBg color="#174F3C" opacity={0.05} />

      <div className="relative z-10 mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="text-center mb-12 sm:mb-16"
        >
          <IslamicArchCrest variant="emerald" className="mb-3" />
          <p className="text-xs sm:text-sm uppercase tracking-[0.28em] font-semibold text-emerald-royal">
            In Sacred Matrimony
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold text-navy">
            The Groom &amp; The Bride
          </h2>
          <GoldDivider variant="emerald" className="mt-4" />
        </motion.div>

        <div className="relative grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-stretch">
          <ProfileCard person={weddingData.couple.groom} delay={0.05} />

          {/* Center connector emblem on desktop */}
          <div
            aria-hidden="true"
            className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 h-14 w-14 items-center justify-center rounded-full border-2 border-gold bg-navy text-gold-light shadow-gold-glow"
          >
            <HeartHandshake className="h-6 w-6" />
          </div>

          <ProfileCard person={weddingData.couple.bride} delay={0.18} />
        </div>
      </div>
    </section>
  )
}

