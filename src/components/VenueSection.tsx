import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation } from 'lucide-react';
import { weddingConfig } from '../config/wedding';

export const VenueSection: React.FC = () => {
  const { venues } = weddingConfig;

  return (
    <section className="relative bg-transparent px-3 py-10 sm:px-4 sm:py-20 lg:py-32">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-8 text-center sm:mb-14 lg:mb-20"
        >
          <span className="font-hindi text-2xl sm:text-3xl text-[#F7E2B5] block mb-2">
            जिथे प्रेमाची सुंदर भेट होते
          </span>
          <h2 className="font-hindi text-2xl sm:text-4xl text-[#FFFDF9] font-semibold tracking-wide">
            साखरपुडा सोहळ्याची खास ठिकाणे 💍
          </h2>
          <div className="flex items-center justify-center gap-3 w-32 mx-auto mt-4 opacity-60">
            <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#D4AF37]" />
            <span className="text-[#D4AF37] text-xs">❖</span>
            <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#D4AF37]" />
          </div>
        </motion.div>

        {/* Venue Cards */}
        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 lg:gap-8">
          {venues.map((venue, idx) => (
            <motion.div
              key={venue.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15, duration: 0.8 }}
              className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#D4AF37]/45 bg-[#25040B]/85 p-5 shadow-2xl backdrop-blur-md transition-all duration-300 hover:border-[#D4AF37]/80 sm:p-8 lg:p-10"
            >
              {/* Corner filigree */}
              <div className="absolute top-2 left-2 text-[#D4AF37]/30 text-xs select-none">✦</div>
              <div className="absolute top-2 right-2 text-[#D4AF37]/30 text-xs select-none">✦</div>
              <div className="absolute bottom-2 left-2 text-[#D4AF37]/30 text-xs select-none">✦</div>
              <div className="absolute bottom-2 right-2 text-[#D4AF37]/30 text-xs select-none">✦</div>

              <div>
                <span className="text-xs uppercase tracking-[0.25em] font-mono text-[#D4AF37] font-semibold block mb-2">
                  {venue.type}
                </span>
                <h3 className="mb-3 break-words font-hindi text-xl font-semibold leading-snug text-[#FFFDF9] sm:text-2xl lg:text-3xl">
                  {venue.name}
                </h3>
                {venue.contacts ? (
                  <div className="mt-5 mb-8 space-y-3">
                    {venue.contacts.map((contact) => (
                      <p
                        key={contact.phone}
                        className="font-hindi text-base sm:text-lg leading-relaxed text-[#F5E6CC]"
                      >
                        {contact.name} -{' '}
                        <a
                          href={`tel:${contact.phone}`}
                          className="hover:text-[#F7E2B5] transition-colors"
                        >
                          {contact.phone}
                        </a>
                      </p>
                    ))}
                  </div>
                ) : (
                  <div className="flex items-start gap-3 mt-5 mb-8">
                    <MapPin className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                    <p className="break-words font-hindi text-sm leading-relaxed text-[#F5E6CC] sm:text-base lg:text-lg">
                      {venue.address}
                    </p>
                  </div>
                )}
              </div>

              {venue.mapsUrl && (
                <a
                  href={venue.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-xl border border-[#D4AF37]/50 bg-gradient-to-r from-[#D4AF37] via-[#E5C365] to-[#B38D28] px-4 py-3 text-xs font-bold tracking-wide text-[#1E0308] shadow-xl transition-all duration-300 hover:-translate-y-0.5 hover:from-[#E5C365] hover:to-[#D4AF37] hover:shadow-2xl sm:px-6 sm:text-sm"
                >
                  <Navigation className="w-4 h-4 text-[#1E0308] group-hover:scale-110 transition-transform" />
                  <span className="font-hindi">गूगल नकाशावर ठिकाण पहा</span>
                </a>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
