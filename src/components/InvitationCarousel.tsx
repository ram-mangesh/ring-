import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

interface InvitationCarouselProps {
  slides: React.ReactNode[];
  isActive: boolean;
}

const marathiDigits = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];
const toMarathiNumerals = (value: number) =>
  String(value).replace(/\d/g, (digit) => marathiDigits[Number(digit)]);

export const InvitationCarousel: React.FC<InvitationCarouselProps> = ({
  slides,
  isActive,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const slideCount = slides.length;

  useEffect(() => {
    if (!isActive || isPaused || slideCount < 2) return;

    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % slideCount);
    }, 15000);

    return () => window.clearInterval(timer);
  }, [isActive, isPaused, slideCount]);

  const showPrevious = () => {
    setActiveIndex((index) => (index - 1 + slideCount) % slideCount);
  };

  const showNext = () => {
    setActiveIndex((index) => (index + 1) % slideCount);
  };

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.changedTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const distance = event.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(distance) < 48) return;
    if (distance < 0) showNext();
    else showPrevious();
  };

  if (slideCount === 0) return null;

  return (
    <div className="relative min-h-screen">
      <div
        role="region"
        aria-label="लग्नसोहळ्याची स्वयंचलित दृश्यफीत"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, x: 48 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -48 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            {slides[activeIndex]}
          </motion.div>
        </AnimatePresence>
      </div>

      {isActive && slideCount > 1 && (
        <nav
          aria-label="विभागांची निवड"
          className="fixed bottom-3 left-1/2 z-40 flex -translate-x-1/2 items-center gap-1 rounded-full border border-[#D4AF37]/45 bg-[#25040B]/95 px-2 py-1.5 shadow-xl backdrop-blur-md sm:bottom-4 sm:gap-2 sm:px-3 sm:py-2"
        >
          <button
            type="button"
            onClick={showPrevious}
            aria-label="मागील विभाग"
            className="flex h-10 w-10 items-center justify-center rounded-full text-[#F7E2B5] transition-colors hover:bg-[#D4AF37]/15 sm:h-11 sm:w-11"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <span className="min-w-12 text-center font-hindi text-sm text-[#F7E2B5]">
            {toMarathiNumerals(activeIndex + 1)} / {toMarathiNumerals(slideCount)}
          </span>

          <button
            type="button"
            onClick={() => setIsPaused((paused) => !paused)}
            aria-label={isPaused ? 'स्वयंचलित बदल सुरू करा' : 'स्वयंचलित बदल थांबवा'}
            title={isPaused ? 'स्वयंचलित बदल सुरू करा' : 'स्वयंचलित बदल थांबवा'}
            className="flex h-10 w-10 items-center justify-center rounded-full text-[#F7E2B5] transition-colors hover:bg-[#D4AF37]/15 sm:h-11 sm:w-11"
          >
            {isPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={showNext}
            aria-label="पुढील विभाग"
            className="flex h-10 w-10 items-center justify-center rounded-full text-[#F7E2B5] transition-colors hover:bg-[#D4AF37]/15 sm:h-11 sm:w-11"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </nav>
      )}
    </div>
  );
};
