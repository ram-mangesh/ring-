import React from 'react';
import { motion } from 'framer-motion';
import { weddingConfig } from '../config/wedding';
import { useCountdown } from '../hooks/useCountdown';

export const CountdownSection: React.FC = () => {
  const countdown = useCountdown(
    weddingConfig.dates.countdown ?? weddingConfig.dates.wedding
  );

  const units = [
    { label: 'दिवस', value: countdown.formatted.days },
    { label: 'तास', value: countdown.formatted.hours },
    { label: 'मिनिटे', value: countdown.formatted.minutes },
    { label: 'सेकंद', value: countdown.formatted.seconds },
  ];

  return (
    <section className="relative overflow-hidden border-y border-[#D4AF37]/30 bg-transparent px-3 py-10 sm:px-4 sm:py-20 lg:py-28">
      {/* Subtle Background Glow */}
      <div className="absolute inset-0 cinematic-grain pointer-events-none opacity-25" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-[#D4AF37]/10 blur-3xl pointer-events-none -z-10" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-8 sm:mb-12 lg:mb-16"
        >
          <span className="font-hindi text-xl sm:text-2xl text-[#F7E2B5] block mb-2">
            शुभ मंगल क्षणांची उलटी गणना
          </span>
          <h2 className="font-hindi text-2xl sm:text-4xl md:text-5xl text-[#FFFDF9] font-semibold tracking-wide drop-shadow-md">
            चिरंतन नात्याकडे आणखी एक पाऊल
          </h2>
          <div className="flex items-center justify-center gap-3 w-32 mx-auto mt-4 opacity-70">
            <div className="h-[1px] flex-1 bg-[#D4AF37]" />
            <span className="text-[#D4AF37] text-xs">❖</span>
            <div className="h-[1px] flex-1 bg-[#D4AF37]" />
          </div>
        </motion.div>

        {/* Large Editorial Countdown Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 md:gap-8 max-w-3xl mx-auto">
          {units.map((unit, idx) => (
            <motion.div
              key={unit.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.7 }}
              className="group relative flex flex-col items-center justify-center rounded-2xl border border-[#D4AF37]/45 bg-[#25040B]/85 p-4 shadow-2xl backdrop-blur-md wedding-card sm:p-6 lg:p-8"
            >
              {/* Dual Gold Hairline Accent */}
              <div className="absolute top-2 left-4 right-4 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-transparent" />
              <div className="absolute bottom-2 left-4 right-4 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-transparent" />

              {/* Large Editorial Number */}
              <div className="font-hindi text-3xl font-bold tracking-tight text-[#F7E2B5] drop-shadow-sm transition-colors duration-300 group-hover:text-[#FFFDF9] min-[380px]:text-4xl sm:text-5xl lg:text-6xl">
                {unit.value}
              </div>

              {/* Label */}
              <span className="mt-2 font-hindi text-xs font-semibold tracking-wide text-[#D4AF37] sm:text-sm">
                {unit.label}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Dynamic Wedding Date Note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-10 font-hindi text-base sm:text-lg text-[#F5DEB3]"
        >
          शुभ क्षणाची प्रतीक्षा —{' '}
          <span className="font-semibold text-[#FFFDF9] underline decoration-[#D4AF37]/50 underline-offset-4">
            ६ डिसेंबर २०२६, सायंकाळी ५:००
          </span>
        </motion.p>
      </div>
    </section>
  );
};
