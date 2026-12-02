import { useRef, useState } from 'react';
import { OpeningCover } from './components/OpeningCover';
import { AudioController, type AudioControllerHandle } from './components/AudioController';
import { HeroSection } from './components/HeroSection';
import { CoupleSection } from './components/CoupleSection';
import { CountdownSection } from './components/CountdownSection';
import { VenueSection } from './components/VenueSection';
import { ReminderSection } from './components/ReminderSection';
import { InvitationCarousel } from './components/InvitationCarousel';
import { CustomCursor } from './components/ui/CustomCursor';

export function App() {
  const [hasOpened, setHasOpened] = useState(false);
  const [hasRevealed, setHasRevealed] = useState(false);
  const audioControllerRef = useRef<AudioControllerHandle>(null);

  const handleOpenInvitation = () => {
    setHasOpened(true);
  };

  return (
    <div className="min-h-screen bg-[url('/images/backgroundimage.png')] bg-cover bg-cente text-[#FFFDF9] selection:bg-[#D4AF37]/35 selection:text-[#FFF8E7] relative overflow-x-hidden">
      {/* Fixed Full-Site Crimson Royal Background Texture */}
      <div 
        className="fixed inset-0 pointer-events-none -z-10 bg-cover bg-center bg-no-repeat opacity-95"
        style={{ backgroundImage: `url('/assets/images/backgroundimage.png')` }}
      />
      {/* Subtle Cinematic Vignette & Atmospheric Depth */}
      <div className="fixed inset-0 pointer-events-none -z-10 bg-radial-gradient from-transparent via-[#2D060F]/35 to-[#160207]/80" />

      {/* Desktop Luxury Magnetic Custom Cursor */}
      <CustomCursor />

      {/* 1. Opening Cover Experience (Wax seal envelope unsealing) */}
      <OpeningCover
        isOpen={hasOpened}
        onOpen={handleOpenInvitation}
        onStartAudio={() => audioControllerRef.current?.playFromUserGesture()}
        onComplete={() => setHasRevealed(true)}
      />

      {/* 2. Floating Background Audio Controller */}
      <AudioController ref={audioControllerRef} autoPlayTrigger />

      {/* 3. Main Wedding Invitation Content */}
      <main className="relative z-10">
        <InvitationCarousel
          isActive={hasRevealed}
          slides={[
            <HeroSection key="hero" isActive={hasRevealed} />,
            <CoupleSection key="couple" />,
            <ReminderSection key="reminder" />,
            <VenueSection key="venue" />,
            <CountdownSection key="countdown" />,
          ]}
        />
      </main>
    </div>
  );
}

export default App;
