import React, {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Music,
  Play,
  Pause,
  Volume2,
  VolumeX,
  ChevronDown,
  ChevronUp,
  AlertCircle,
} from 'lucide-react'
import { weddingData } from '../data/weddingData'

/**
 * Floating Islamic Nasheed player at the bottom-right corner.
 * Maintains a single persistent <audio> element across the entire site:
 * 1. On initial load, attempts muted autoplay if permitted by the browser.
 * 2. When the visitor clicks "Open Invitation" (or Play), immediately unmutes
 *    and plays with sound without restarting an already-playing stream.
 * 3. Continues playing uninterrupted while scrolling across sections.
 */
const AmbientAudio = forwardRef(function AmbientAudio(_, ref) {
  const { trackTitle, audioUrl } = weddingData.audio

  const asideRef = useRef(null)
  const audioRef = useRef(null)
  const userPausedRef = useRef(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [volume, setVolume] = useState(0.75)
  const [isExpanded, setIsExpanded] = useState(false)
  const [hasError, setHasError] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  // Sync volume & mute state with the single <audio> element
  useEffect(() => {
    const audioEl = audioRef.current
    if (!audioEl) return
    audioEl.volume = volume
    audioEl.muted = isMuted
  }, [volume, isMuted])

  const startUnmutedPlayback = useCallback(async () => {
    const audioEl = audioRef.current
    if (!audioEl || !audioUrl) {
      setHasError(true)
      setErrorMessage('Audio source is not configured.')
      return false
    }
    if (hasError || audioEl.error) {
      setHasError(true)
      setErrorMessage(`Unable to load ${audioUrl}. Please verify the MP3 file exists.`)
      return false
    }

    userPausedRef.current = false
    setIsMuted(false)
    audioEl.muted = false
    audioEl.volume = volume

    // If muted autoplay is already running, unmuting continues seamlessly without restarting.
    if (!audioEl.paused) {
      setIsPlaying(true)
      setErrorMessage('')
      return true
    }

    try {
      await audioEl.play()
      setIsPlaying(true)
      setErrorMessage('')
      return true
    } catch {
      setIsPlaying(false)
      return false
    }
  }, [audioUrl, hasError, volume])

  useImperativeHandle(
    ref,
    () => ({
      startPlayback: () => startUnmutedPlayback(),
    }),
    [startUnmutedPlayback]
  )

  // On initial page open, attempt browser-friendly muted autoplay.
  // Never claims unmuted autoplay without user interaction; unmuting happens on "Open Invitation" or user click.
  useEffect(() => {
    const audioEl = audioRef.current
    if (!audioEl || !audioUrl) return

    let cancelled = false

    const tryMutedAutoplay = async () => {
      if (userPausedRef.current || !audioEl.paused) return
      try {
        audioEl.muted = true
        setIsMuted(true)
        await audioEl.play()
        if (!cancelled) {
          setIsPlaying(true)
        }
      } catch {
        // Browser blocked even muted autoplay; reset mute state so Play starts with sound on click.
        if (!cancelled) {
          audioEl.muted = false
          setIsMuted(false)
          setIsPlaying(false)
        }
      }
    }

    tryMutedAutoplay()

    return () => {
      cancelled = true
    }
  }, [audioUrl])

  const handlePlay = async () => {
    const ok = await startUnmutedPlayback()
    if (!ok && !hasError) {
      setErrorMessage('Tap Play again to start audio playback.')
    }
  }

  const handlePause = () => {
    const audioEl = audioRef.current
    if (!audioEl) return
    userPausedRef.current = true
    audioEl.pause()
  }

  const handleTogglePlayPause = () => {
    const audioEl = audioRef.current
    if (audioEl && !audioEl.paused && !audioEl.muted) {
      handlePause()
    } else if (audioEl && !audioEl.paused && audioEl.muted) {
      // Currently muted-autoplaying: clicking main button unmutes with sound
      startUnmutedPlayback()
    } else {
      handlePlay()
    }
  }

  const handleToggleMute = () => {
    const audioEl = audioRef.current
    const nextMuted = !isMuted
    setIsMuted(nextMuted)
    if (audioEl) {
      audioEl.muted = nextMuted
    }
  }

  const handleVolumeChange = (e) => {
    const nextVolume = Number(e.target.value)
    setVolume(nextVolume)
    if (nextVolume > 0 && isMuted) {
      setIsMuted(false)
    }
  }

  const isAudiblyPlaying = isPlaying && !isMuted

  return (
    <aside
      ref={asideRef}
      aria-label="Wedding Nasheed Audio Player"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-2.5 max-w-[calc(100vw-2rem)]"
    >
      {/* Single persistent HTMLAudioElement instance */}
      <audio
        ref={audioRef}
        src={audioUrl}
        loop
        preload="auto"
        onPlay={() => {
          setIsPlaying(true)
          setHasError(false)
          setErrorMessage('')
        }}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
        onError={() => {
          setIsPlaying(false)
          setHasError(true)
          setErrorMessage(
            `Audio file could not be loaded (${audioUrl}). Please ensure public${audioUrl} exists.`
          )
        }}
      />

      {/* Expandable Volume & Track Controls Panel */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="w-72 sm:w-80 rounded-2xl border border-gold/50 bg-navy/95 p-4 text-ivory shadow-gold-card backdrop-blur-md"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                {/* Antique Gold Circular Rotating Music Disc */}
                <span
                  aria-hidden="true"
                  className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-gold bg-gradient-to-br from-navy-rich via-navy-deep to-navy shadow-gold-glow ${
                    isPlaying ? 'animate-[spin_6s_linear_infinite]' : ''
                  }`}
                >
                  <span className="absolute inset-1 rounded-full border border-gold/35" />
                  <Music className="h-4 w-4 text-gold-light" />
                </span>

                <div className="min-w-0">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-gold/90 font-semibold">
                    {hasError
                      ? 'Audio Unavailable'
                      : isAudiblyPlaying
                      ? 'Now Playing'
                      : isPlaying && isMuted
                      ? 'Playing (Muted)'
                      : 'Wedding Nasheed'}
                  </p>
                  <p className="truncate font-serif text-sm sm:text-base font-medium text-ivory">
                    {trackTitle}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsExpanded(false)}
                aria-label="Minimize audio player"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-gold/80 hover:bg-gold/10 hover:text-gold-light transition-colors"
              >
                <ChevronDown className="h-4 w-4" />
              </button>
            </div>

            {/* Play & Pause Controls */}
            <div className="mt-4 flex items-center gap-2">
              <button
                type="button"
                onClick={handlePlay}
                disabled={isAudiblyPlaying || hasError}
                className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold tracking-wide transition-all ${
                  isAudiblyPlaying || hasError
                    ? 'border border-gold/30 bg-navy-deep/70 text-gold/60 cursor-default'
                    : 'bg-gold-gradient text-navy-deep shadow-gold-glow hover:brightness-105 active:scale-95'
                }`}
              >
                <Play className="h-3.5 w-3.5" />
                <span>Play</span>
              </button>

              <button
                type="button"
                onClick={handlePause}
                disabled={!isPlaying}
                className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold tracking-wide transition-all ${
                  !isPlaying
                    ? 'border border-gold/30 bg-navy-deep/70 text-ivory/45 cursor-default'
                    : 'border border-gold/65 bg-navy-deep text-gold-light hover:bg-gold/15 active:scale-95'
                }`}
              >
                <Pause className="h-3.5 w-3.5" />
                <span>Pause</span>
              </button>
            </div>

            {/* Mute & Volume Slider */}
            <div className="mt-3.5 flex items-center gap-3">
              <button
                type="button"
                onClick={handleToggleMute}
                disabled={hasError}
                aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
                title={isMuted ? 'Unmute' : 'Mute'}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-navy-deep text-gold-light hover:border-gold transition-colors disabled:opacity-50"
              >
                {isMuted || volume === 0 ? (
                  <VolumeX className="h-4 w-4 text-gold/70" />
                ) : (
                  <Volume2 className="h-4 w-4 text-gold-light" />
                )}
              </button>

              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                disabled={hasError}
                value={isMuted ? 0 : volume}
                onChange={handleVolumeChange}
                aria-label="Nasheed volume"
                className="h-1.5 flex-1 cursor-pointer appearance-none rounded-full bg-gold/25 accent-[#D6B66F] disabled:opacity-50"
              />

              <span className="w-9 text-right text-[11px] tabular-nums text-gold-pale/80">
                {isMuted ? '0%' : `${Math.round(volume * 100)}%`}
              </span>
            </div>

            {errorMessage && (
              <div className="mt-3 flex items-start gap-2 rounded-xl border border-amber-400/35 bg-navy-deep/90 p-2.5 text-[11px] text-amber-200">
                <AlertCircle className="h-3.5 w-3.5 shrink-0 mt-0.5 text-amber-300" />
                <span>{errorMessage}</span>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Compact Floating Control Bar */}
      <div className="flex items-center gap-2 rounded-full border border-gold/55 bg-navy/95 p-1.5 pr-2.5 shadow-gold-glow backdrop-blur-md">
        {/* Rotating Antique Gold Circular Music Disc */}
        <button
          type="button"
          onClick={handleTogglePlayPause}
          aria-label={
            isAudiblyPlaying
              ? 'Pause nasheed'
              : isPlaying && isMuted
              ? 'Unmute nasheed'
              : 'Play nasheed'
          }
          title={
            isAudiblyPlaying
              ? 'Pause Nasheed'
              : isPlaying && isMuted
              ? 'Unmute Nasheed'
              : 'Play Nasheed'
          }
          className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-gold bg-navy-deep text-gold-light shadow-sm transition-transform hover:scale-105 active:scale-95"
        >
          <span
            aria-hidden="true"
            className={`absolute inset-0.5 rounded-full border border-dashed border-gold/45 ${
              isPlaying ? 'animate-[spin_6s_linear_infinite]' : ''
            }`}
          />
          {hasError ? (
            <AlertCircle className="relative z-10 h-4 w-4 text-amber-300" />
          ) : isAudiblyPlaying ? (
            <Pause className="relative z-10 h-4 w-4 text-gold-light" />
          ) : (
            <Music className="relative z-10 h-4 w-4 text-gold" />
          )}
        </button>

        <button
          type="button"
          onClick={() => setIsExpanded((prev) => !prev)}
          aria-expanded={isExpanded}
          aria-label="Open audio controls"
          className="flex items-center gap-1.5 text-left max-w-[140px] sm:max-w-[195px] pr-1"
        >
          <div className="min-w-0 flex-1">
            <span className="block text-[10px] uppercase tracking-[0.16em] text-gold font-semibold">
              {hasError
                ? 'Audio Error'
                : isAudiblyPlaying
                ? 'Playing'
                : isPlaying && isMuted
                ? 'Muted'
                : 'Nasheed'}
            </span>
            <span className="block truncate text-xs text-ivory/90">
              {trackTitle}
            </span>
          </div>
          {isExpanded ? (
            <ChevronDown className="h-3.5 w-3.5 shrink-0 text-gold/80" />
          ) : (
            <ChevronUp className="h-3.5 w-3.5 shrink-0 text-gold/80" />
          )}
        </button>

        <button
          type="button"
          onClick={handleToggleMute}
          disabled={hasError}
          aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
          title={isMuted ? 'Unmute' : 'Mute'}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold/35 bg-navy-deep/80 text-gold hover:border-gold hover:text-gold-light transition-colors disabled:opacity-50"
        >
          {isMuted || volume === 0 ? (
            <VolumeX className="h-3.5 w-3.5" />
          ) : (
            <Volume2 className="h-3.5 w-3.5" />
          )}
        </button>
      </div>
    </aside>
  )
})

export default AmbientAudio
