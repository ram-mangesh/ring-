import React from 'react';
import { motion } from 'framer-motion';
import { weddingConfig } from '../config/wedding';
import { FloatingPetals } from './ui/FloatingPetals';
import { ParticleRevealImage } from './ParticleRevealImage';

interface HeroSectionProps {
  isActive: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ isActive }) => {
  const { couple, invocation, dates } = weddingConfig;

  return (
    <section className="relative min-h-[92vh] flex flex-col items-center justify-center pt-10 pb-20 md:pt-16 md:pb-28 px-4 overflow-hidden bg-transparent">
      {/* Floating Floral Petals */}
      <FloatingPetals count={16} className="opacity-60" />

      {/* Cinematic Film Grain & Texture Overlay */}
      <div className="absolute inset-0 cinematic-grain pointer-events-none opacity-30" />

      {/* Soft Ambient Gold Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-[#D4AF37]/15 blur-3xl pointer-events-none -z-10" />

      <ParticleRevealImage
        src="/assets/images/groom-mrinal-cutout.png"
        alt={couple.groom.fullName}
        className="groom-image pointer-events-none z-0"
        isActive={isActive}
        effect="spiral"
      />

      <ParticleRevealImage
        src="/assets/images/bride-nisha-cutout.png"
        alt={couple.bride.fullName}
        className="bride-image pointer-events-none z-0"
        isActive={isActive}
        effect="wave"
      />

      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center text-center">
        {/* 1. Divine Lord Ganesha Emblem */}
        <motion.div
          initial={{ opacity: 0, y: -15, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="mb-4 flex flex-col items-center"
        >
          <div className="relative w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 flex items-center justify-center p-1.5">
            <img
              src="/assets/decorations/ganapti-logo.webp"
              alt="श्री गणेश"
              className="w-full h-full object-contain filter drop-shadow-[0_4px_12px_rgba(212,175,55,0.4)]"
            />
          </div>
        </motion.div>

        {/* 2. Sacred Mantra */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.9 }}
          className="mb-5 max-w-2xl px-4"
        >
          <p className="max-w-[calc(100vw-2rem)] font-hindi text-[clamp(1.5rem,5vw,2.8125rem)] text-[#F7E2B5] font-medium leading-relaxed tracking-normal whitespace-pre-line drop-shadow-sm">
            {invocation.ganeshaMantra.sanskrit}
          </p>
        </motion.div>

        {/* Golden Ornamental Flourish Line */}
        <motion.div 
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 0.8, scaleX: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="flex items-center gap-3 w-40 my-2"
        >
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#D4AF37]" />
          <span className="text-[#D4AF37] text-xs">❖</span>
          <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#D4AF37]" />
        </motion.div>

        {/* 3. Staggered Cinematic Text Reveal */}
        <div className="my-4 flex flex-col items-center">
          {/* Family invitation line */}
          <motion.span
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8, ease: 'easeOut' }}
            className="font-cormorant tracking-[0.28em] uppercase text-xs sm:text-sm md:text-base text-[#E5C583] font-semibold mb-3 block"
          >
            आपल्या कुटुंबीयांसह
          </motion.span>

          {/* Groom Name */}
          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
            transition={{ delay: 0.85, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="text-center font-hindi text-2xl font-normal leading-tight text-[#FFFDF9] drop-shadow-md sm:text-4xl md:text-5xl"
          >
            {couple.groom.fullName}
          </motion.h1>

          {/* Amper & Calligraphic Connection */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isActive ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ delay: 3, duration: 0.8 }}
            className="my-1 sm:my-2"
          >
            <span className="font-arizonia text-3xl sm:text-4xl md:text-5xl text-[#D4AF37] transform -rotate-3 block px-3">
              &
            </span>
          </motion.div>

          {/* Bride Name */}
          <motion.h2
            initial={{ opacity: 0, y: 22 }}
            animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
            transition={{ delay: 3.1, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="font-hindi text-[clamp(1.125rem,5vw,3.75rem)] text-[#FFFDF9] font-normal leading-tight drop-shadow-md"
          >
            {couple.bride.fullName}
          </motion.h2>

          {/* Wedding announcement */}
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6, duration: 0.8 }}
            className="font-garamond italic text-base sm:text-lg md:text-xl text-[#F5DEB3] mt-3 block tracking-wide"
          >
            विवाहबंधनात अडकत आहेत
          </motion.span>
        </div>

        {/* Auspicious Date Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.8 }}
          className="mt-2 mb-10"
        >
          <div className="px-6 py-2 rounded-full border border-[#D4AF37]/50 bg-[#25040B]/75 backdrop-blur-md shadow-lg">
            <span className="font-cormorant text-base sm:text-lg text-[#FFF8E7] font-semibold tracking-wider">
              {dates.displayWeddingDate}
            </span>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
