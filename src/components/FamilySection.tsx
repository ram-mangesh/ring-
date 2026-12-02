import React from 'react';
import { motion } from 'framer-motion';
import { Phone, MessageCircle, Heart, Sparkles } from 'lucide-react';
import { weddingConfig } from '../config/wedding';

export const FamilySection: React.FC = () => {
  const { family, rsvp } = weddingConfig;

  return (
    <section className="py-20 md:py-32 px-4 bg-transparent relative overflow-hidden border-t border-[#D4AF37]/25">
      <div className="max-w-5xl mx-auto space-y-20">
        {/* Section Intro */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <span className="font-arizonia text-3xl sm:text-4xl text-[#F7E2B5] block mb-2">
            Warmest Wishes & Affection
          </span>
          <h2 className="font-cinzel text-3xl sm:text-4xl md:text-5xl text-[#FFFDF9] font-semibold tracking-wide uppercase drop-shadow-md">
            Family & Well-Wishers
          </h2>
          <div className="flex items-center justify-center gap-3 w-32 mx-auto mt-4 opacity-70">
            <div className="h-[1px] flex-1 bg-[#D4AF37]" />
            <span className="text-[#D4AF37] text-xs">❖</span>
            <div className="h-[1px] flex-1 bg-[#D4AF37]" />
          </div>
        </motion.div>

        {/* 1. With Regards */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <span className="font-cormorant tracking-[0.25em] text-xs sm:text-sm uppercase text-[#D4AF37] font-semibold block mb-1 font-mono">
            Cordial Blessings
          </span>
          <h3 className="font-cinzel text-2xl sm:text-3xl text-[#FFFDF9] font-semibold tracking-wide uppercase mb-6">
            With Regards
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl mx-auto">
            {family.withRegards.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08, duration: 0.6 }}
                className="py-3 px-5 rounded-2xl bg-[#25040B]/85 border border-[#D4AF37]/40 shadow-lg text-center wedding-card"
              >
                <span className="font-garamond text-base sm:text-lg text-[#FFFDF9] font-medium">
                  {item}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* 2. With Best Compliments */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <span className="font-cormorant tracking-[0.25em] text-xs sm:text-sm uppercase text-[#D4AF37] font-semibold block mb-1 font-mono">
            Loving Greetings From
          </span>
          <h3 className="font-cinzel text-2xl sm:text-3xl text-[#FFFDF9] font-semibold tracking-wide uppercase mb-6">
            With Best Compliments
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5 max-w-4xl mx-auto">
            {family.withBestCompliments.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05, duration: 0.6 }}
                className="py-2.5 px-3.5 rounded-2xl bg-[#25040B]/85 border border-[#D4AF37]/40 shadow-sm text-center wedding-card"
              >
                <span className="font-garamond text-sm sm:text-base text-[#FFFDF9] font-medium">
                  {item}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* 3. Little Flowers */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl mx-auto p-8 sm:p-10 rounded-3xl bg-[#25040B]/85 backdrop-blur-md border border-[#D4AF37]/45 shadow-2xl"
        >
          <div className="w-10 h-10 rounded-full bg-[#D4AF37]/20 text-[#D4AF37] flex items-center justify-center mx-auto mb-3">
            <Heart className="w-5 h-5 text-[#D4AF37]" />
          </div>
          <span className="font-arizonia text-2xl sm:text-3xl text-[#F7E2B5] block mb-1">
            Little Smiles
          </span>
          <h3 className="font-cinzel text-xl sm:text-2xl text-[#FFFDF9] font-semibold tracking-wide uppercase mb-5">
            Little Flowers
          </h3>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {family.littleFlowers.map((child, idx) => (
              <span
                key={idx}
                className="px-4 py-1.5 rounded-full bg-[#160206]/85 text-xs sm:text-sm font-garamond text-[#F5DEB3] border border-[#D4AF37]/35 shadow-xs"
              >
                {child}
              </span>
            ))}
          </div>
        </motion.div>

        {/* 4. RSVP Coordinators / Direct Contacts */}
        {rsvp.coordinators.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center pt-6"
          >
            <span className="font-arizonia text-2xl sm:text-3xl text-[#F7E2B5] block mb-1">
              Warm Hospitality
            </span>
            <h3 className="font-cinzel text-2xl sm:text-3xl text-[#FFFDF9] font-semibold tracking-wide uppercase mb-8">
              RSVP & Inquiries
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-xl mx-auto">
              {rsvp.coordinators.map((coordinator, idx) => (
                <div
                  key={idx}
                  className="p-6 bg-[#25040B]/85 rounded-2xl border border-[#D4AF37]/45 shadow-2xl flex flex-col items-center gap-3 wedding-card"
                >
                  <p className="font-cinzel font-semibold text-base sm:text-lg text-[#FFFDF9]">
                    {coordinator.name}
                  </p>
                  <p className="font-mono text-sm text-[#EAD2B2] tracking-wider">
                    {coordinator.displayPhone}
                  </p>
                  <div className="flex items-center gap-3 pt-2">
                    <a
                      href={coordinator.callUrl}
                      className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B38D28] hover:brightness-110 text-[#25040B] text-xs font-bold tracking-wide uppercase transition-all shadow-md"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>Call</span>
                    </a>
                    <a
                      href={coordinator.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-semibold tracking-wide uppercase transition-colors shadow-md"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* 5. Our Concerns */}
        {family.ourConcerns.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center pt-8 border-t border-[#D4AF37]/25"
          >
            <h4 className="font-cinzel text-sm sm:text-base text-[#D4AF37] font-semibold uppercase tracking-[0.25em] mb-4">
              Our Concerns
            </h4>
            <div className="flex flex-wrap justify-center gap-3 max-w-2xl mx-auto">
              {family.ourConcerns.map((concern, idx) => (
                <span
                  key={idx}
                  className="px-4 py-1.5 rounded-xl bg-[#25040B]/85 text-xs sm:text-sm font-garamond text-[#FFFDF9] border border-[#D4AF37]/35 shadow-xs"
                >
                  {concern}
                </span>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};
