import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, Music } from 'lucide-react';
import { weddingConfig } from '../config/wedding';

interface AudioControllerProps {
  autoPlayTrigger?: boolean;
}

export const AudioController: React.FC<AudioControllerProps> = ({ autoPlayTrigger }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const hasStartedRef = useRef(false);
  const hasPlayedRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  const playAudio = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;

    try {
      if (!hasStartedRef.current) {
        const startAtSeconds = weddingConfig.audio.startAtSeconds ?? 0;
        if (audio.readyState >= HTMLMediaElement.HAVE_METADATA) {
          audio.currentTime = startAtSeconds;
          hasStartedRef.current = true;
        }
      }
      await audio.play();
      if (audio.readyState >= HTMLMediaElement.HAVE_METADATA) {
        hasStartedRef.current = true;
      }
      hasPlayedRef.current = true;
      setIsPlaying(true);
    } catch (error) {
      console.warn('Audio playback was blocked or failed:', error);
    }
  }, []);

  useEffect(() => {
    if (autoPlayTrigger && audioRef.current && !hasInteracted) {
      setHasInteracted(true);
      void playAudio();
    }
  }, [autoPlayTrigger, hasInteracted, playAudio]);

  useEffect(() => {
    if (!autoPlayTrigger) return;

    const retryPlaybackAfterGesture = () => {
      if (!hasPlayedRef.current && !isPlaying) void playAudio();
    };

    document.addEventListener('pointerdown', retryPlaybackAfterGesture);
    document.addEventListener('keydown', retryPlaybackAfterGesture);
    return () => {
      document.removeEventListener('pointerdown', retryPlaybackAfterGesture);
      document.removeEventListener('keydown', retryPlaybackAfterGesture);
    };
  }, [autoPlayTrigger, isPlaying, playAudio]);

  const toggleAudio = () => {
    if (!audioRef.current) return;
    setHasInteracted(true);

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      void playAudio();
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src={weddingConfig.audio.src}
        preload="auto"
        className="hidden"
        onPlay={() => {
          hasPlayedRef.current = true;
          setIsPlaying(true);
        }}
        onPause={() => setIsPlaying(false)}
        onLoadedMetadata={(event) => {
          const audio = event.currentTarget;
          const startAtSeconds = weddingConfig.audio.startAtSeconds ?? 0;
          if (!hasStartedRef.current && startAtSeconds > 0) {
            audio.currentTime = startAtSeconds;
            hasStartedRef.current = true;
          }
        }}
        onEnded={(event) => {
          if (!weddingConfig.audio.loop) return;
          event.currentTarget.currentTime = weddingConfig.audio.startAtSeconds ?? 0;
          void event.currentTarget.play().catch((error: unknown) => {
            console.warn('Audio could not restart from its configured start position:', error);
          });
        }}
      />
      <aside aria-label="ध्वनी नियंत्रक" className="fixed bottom-4 right-4 z-40 sm:bottom-6 sm:right-6">
        <div className="relative flex items-center gap-2">
        {/* Playing audio title pill */}
        {isPlaying && (
          <div className="hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#25040B]/90 backdrop-blur-md border border-[#D4AF37]/50 text-[#F7E2B5] text-xs font-serif shadow-xl animate-fade-in">
            <Music className="w-3.5 h-3.5 text-[#D4AF37] animate-bounce" />
            <span>{weddingConfig.audio.title}</span>
          </div>
        )}

        <button
          type="button"
          onClick={toggleAudio}
          aria-label={isPlaying ? 'पार्श्वसंगीत बंद करा' : 'पार्श्वसंगीत सुरू करा'}
          title={isPlaying ? 'संगीत बंद करा' : 'संगीत सुरू करा'}
          className={`relative group flex h-12 w-12 items-center justify-center rounded-full backdrop-blur-md transition-all duration-300 shadow-2xl border sm:h-14 sm:w-14 ${
            isPlaying
              ? 'bg-[#25040B]/95 border-[#D4AF37] text-[#D4AF37] ring-2 ring-[#D4AF37]/40 shadow-[#D4AF37]/30'
              : 'bg-[#1E0308]/85 border-[#D4AF37]/30 text-[#FFFDF9]/80 hover:text-white'
          }`}
        >
          {isPlaying ? (
            <>
              {/* Subtle expanding soundwaves ring */}
              <span className="absolute -inset-1.5 rounded-full border border-[#D4AF37]/50 animate-ping pointer-events-none opacity-30" />

              {/* Rotating golden vinyl grooves */}
              <div className="absolute inset-1 rounded-full border border-[#D4AF37]/20 animate-spin-slow pointer-events-none" />

              <Volume2 className="w-5 h-5 text-[#E0B278]" />
            </>
          ) : (
            <VolumeX className="w-5 h-5" />
          )}
        </button>
        </div>
      </aside>
    </>
  );
};
