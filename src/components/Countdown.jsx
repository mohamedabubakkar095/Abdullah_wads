import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { weddingData } from '../data/weddingData'
import { GoldDivider, IslamicPatternBg } from './OrnamentalAssets'

function calculateTimeLeft(targetIso) {
  const target = new Date(targetIso).getTime()
  const now = Date.now()
  const diff = Math.max(0, target - now)

  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24)
  const minutes = Math.floor((diff / (1000 * 60)) % 60)
  const seconds = Math.floor((diff / 1000) % 60)

  return {
    days,
    hours,
    minutes,
    seconds,
    isPast: target - now <= 0,
  }
}

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState(() =>
    calculateTimeLeft(weddingData.ceremony.isoDateTimeIST)
  )

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(weddingData.ceremony.isoDateTimeIST))
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const units = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ]

  return (
    <section
      id="countdown"
      className="relative overflow-hidden bg-islamic-navy py-20 sm:py-24 px-4 sm:px-6 text-center"
    >
      <IslamicPatternBg color="#D6B66F" opacity={0.06} />

      <div className="relative z-10 mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
        >
          <p className="text-xs sm:text-sm uppercase tracking-[0.28em] text-gold/90">
            Counting Down To The Blessed Moment
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-gold-foil">
            {weddingData.ceremony.dateDisplay}
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-ivory/75 tracking-wide">
            {weddingData.ceremony.timeDisplay} · {weddingData.ceremony.timezoneLabel}
          </p>
          <GoldDivider variant="gold" className="my-6" />
        </motion.div>

        {timeLeft.isPast ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="mx-auto max-w-lg rounded-2xl border border-gold/40 bg-navy-deep/70 p-8 shadow-gold-glow"
          >
            <p className="font-display text-2xl sm:text-3xl text-gold-light">
              Alhamdulillah — The Nikah Day Has Arrived!
            </p>
            <p className="mt-2 text-sm text-ivory/80">
              {weddingData.ceremony.dateDisplay} · {weddingData.ceremony.timeDisplay}
            </p>
          </motion.div>
        ) : (
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
            {units.map((unit, idx) => (
              <motion.div
                key={unit.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: idx * 0.08 }}
                className="relative rounded-2xl border border-gold/40 bg-navy-deep/75 px-4 py-6 sm:py-8 shadow-gold-card backdrop-blur-sm"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-1.5 rounded-xl border border-gold/15"
                />
                <div className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-gold-foil tabular-nums">
                  {String(unit.value).padStart(2, '0')}
                </div>
                <div className="mt-2 text-xs sm:text-sm uppercase tracking-[0.22em] text-ivory/80">
                  {unit.label}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

