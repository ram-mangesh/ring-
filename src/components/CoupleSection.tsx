import React from 'react';
import { motion } from 'framer-motion';
import { weddingConfig } from '../config/wedding';
import { CinematicFrame } from './ui/CinematicFrame';

export const CoupleSection: React.FC = () => {
  const { invocation, couple } = weddingConfig;

  return (
    <section className="relative overflow-hidden bg-transparent px-3 py-10 sm:px-4 sm:py-20 lg:py-32">
      {/* Background Soft Gold Ambient Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#D4AF37]/8 blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto">
        {/* Groom & Bride Editorial Profile Cards */}
        <div className="mx-auto grid max-w-7xl grid-cols-2 items-center gap-3 sm:gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(280px,1.15fr)_minmax(0,0.9fr)] lg:gap-8">
          {/* Groom Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="order-1 relative w-full rounded-2xl border border-[#D4AF37]/45 bg-[#25040B]/85 p-3 text-center shadow-2xl backdrop-blur-md wedding-card sm:p-6 lg:order-1 lg:p-10"
          >
            <span className="text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-semibold block mb-2 font-mono">
              वर
            </span>
            <h3 className="font-hindi text-base font-semibold leading-snug text-[#FFFDF9] min-[380px]:text-lg sm:text-2xl lg:text-3xl">
              {couple.groom.fullName}
            </h3>
            <div className="w-14 h-[1px] bg-[#D4AF37]/60 mx-auto my-3" />
            <p className="font-hindi text-xs font-medium leading-relaxed text-[#F5DEB3] min-[380px]:text-sm sm:text-base lg:text-lg">
              {invocation.blessings.groomLineage}
            </p>
          </motion.div>

          {/* Couple portrait between the profile cards */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.9 }}
            className="col-span-2 order-3 mx-auto w-full max-w-[180px] sm:max-w-[240px] lg:col-span-1 lg:order-2 lg:max-w-none"
          >
            <CinematicFrame aspectRatio="aspect-[4/5] lg:aspect-[2/3]">
              <img
                src="/assets/images/couple-portrait-whatsapp.jpeg"
                alt={`${couple.groom.name} & ${couple.bride.name}`}
                className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-1000 ease-out"
                loading="lazy"
              />
            </CinematicFrame>
          </motion.div>

          {/* Bride Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="order-2 relative w-full rounded-2xl border border-[#D4AF37]/45 bg-[#25040B]/85 p-3 text-center shadow-2xl backdrop-blur-md wedding-card sm:p-6 lg:order-3 lg:p-10"
          >
            <span className="text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-semibold block mb-2 font-mono">
              वधू
            </span>
            <h3 className="font-hindi text-base font-semibold leading-snug text-[#FFFDF9] min-[380px]:text-lg sm:text-2xl lg:text-3xl">
              {couple.bride.fullName}
            </h3>
            <div className="w-14 h-[1px] bg-[#D4AF37]/60 mx-auto my-3" />
            <p className="font-hindi text-xs font-medium leading-relaxed text-[#F5DEB3] min-[380px]:text-sm sm:text-base lg:text-lg">
              {invocation.blessings.brideLineage}
            </p>
          </motion.div>
        </div>

      </div>
    </section>
  );
};
