import React, { useEffect, useRef, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import OpeningInvitation from './components/OpeningInvitation'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import CoupleDetails from './components/CoupleDetails'
import DuaSection from './components/DuaSection'
import Countdown from './components/Countdown'
import NikahDetails from './components/NikahDetails'
import Reception from './components/Reception'
import FamilyInvitation from './components/FamilyInvitation'
import WhatsAppShare from './components/WhatsAppShare'
import Footer from './components/Footer'
import AmbientAudio from './components/AmbientAudio'

export default function App() {
  const [invitationOpened, setInvitationOpened] = useState(false)
  const audioControlRef = useRef(null)

  // Prevent background scrolling until the guest clicks "Open Invitation"
  useEffect(() => {
    if (!invitationOpened) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [invitationOpened])

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-navy text-ivory selection:bg-gold/30 selection:text-gold-pale">
        <OpeningInvitation
          isOpen={invitationOpened}
          onStartAudio={() => audioControlRef.current?.startPlayback()}
          onOpen={() => {
            setInvitationOpened(true)
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
        />

        <Navbar />

        <main>
          <Hero />
          <CoupleDetails />
          <DuaSection />
          <Countdown />
          <NikahDetails />
          <Reception />
          <FamilyInvitation />
          <WhatsAppShare />
        </main>

        <Footer />
        <AmbientAudio ref={audioControlRef} />
      </div>
    </MotionConfig>
  )
}

