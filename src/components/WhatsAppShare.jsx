import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { MessageCircle, Copy, Check } from 'lucide-react'
import { weddingData } from '../data/weddingData'
import { GoldDivider, IslamicPatternBg } from './OrnamentalAssets'

export default function WhatsAppShare() {
  const [copied, setCopied] = useState(false)

  const currentUrl =
    typeof window !== 'undefined' ? window.location.origin : ''
  const shareMessage = weddingData.whatsapp.buildShareText(currentUrl)
  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(shareMessage)}`

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareMessage)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      // Fallback ignored if clipboard blocked
    }
  }

  return (
    <section
      id="share"
      className="relative overflow-hidden bg-islamic-navy py-16 sm:py-22 px-4 sm:px-6 text-center"
    >
      <IslamicPatternBg color="#D6B66F" opacity={0.055} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.65 }}
        className="relative z-10 mx-auto max-w-2xl rounded-2xl border border-gold/40 bg-navy-deep/75 px-6 py-10 sm:px-10 sm:py-12 shadow-gold-card backdrop-blur-sm"
      >
        <p className="text-xs sm:text-sm uppercase tracking-[0.26em] text-gold/90">
          Spread The Joy
        </p>
        <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-gold-foil">
          Share This Invitation
        </h2>
        <GoldDivider variant="gold" className="my-5" />
        <p className="text-sm sm:text-base text-ivory/80 max-w-lg mx-auto">
          Invite family and friends to celebrate the blessed Nikah of{' '}
          {weddingData.couple.groom.name} &amp; {weddingData.couple.bride.name}{' '}
          via WhatsApp.
        </p>

        <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-[#1E8E5A] px-7 py-3.5 text-sm font-semibold tracking-wide text-white shadow-lg transition-all hover:bg-[#18764A] active:scale-[0.98]"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Share on WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={handleCopy}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-gold/45 bg-navy/80 px-6 py-3.5 text-sm font-medium text-gold-light hover:bg-gold/15 transition-colors"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-emerald-300" />
                <span>Invitation Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                <span>Copy Invitation Message</span>
              </>
            )}
          </button>
        </div>
      </motion.div>
    </section>
  )
}

