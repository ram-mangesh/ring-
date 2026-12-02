import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Bell, ChevronLeft, ChevronRight } from 'lucide-react';
import { weddingConfig } from '../config/wedding';
import { generateGoogleCalendarUrl } from '../lib/calendar';

const marathiMonths = [
  'जानेवारी',
  'फेब्रुवारी',
  'मार्च',
  'एप्रिल',
  'मे',
  'जून',
  'जुलै',
  'ऑगस्ट',
  'सप्टेंबर',
  'ऑक्टोबर',
  'नोव्हेंबर',
  'डिसेंबर',
];
const marathiWeekdays = ['रवि', 'सोम', 'मंगळ', 'बुध', 'गुरु', 'शुक्र', 'शनि'];
const marathiDigits = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];
const toMarathiNumerals = (value: number | string) =>
  String(value).replace(/\d/g, (digit) => marathiDigits[Number(digit)]);

export const ReminderSection: React.FC = () => {
  const { reminder } = weddingConfig;
  const calendarUrl = generateGoogleCalendarUrl(reminder.calendarEvent);
  const [visibleMonth, setVisibleMonth] = useState(() => new Date(2026, 11, 1));
  const year = visibleMonth.getFullYear();
  const month = visibleMonth.getMonth();
  const monthLabel = `${marathiMonths[month]} ${toMarathiNumerals(year)}`;
  const firstWeekday = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cellCount = Math.ceil((firstWeekday + daysInMonth) / 7) * 7;
  const calendarDays = Array.from({ length: cellCount }, (_, index) => {
    const day = index - firstWeekday + 1;
    return day > 0 && day <= daysInMonth ? day : null;
  });

  const changeMonth = (offset: number) => {
    setVisibleMonth(new Date(year, month + offset, 1));
  };

  return (
    <section className="relative border-t border-[#D4AF37]/20 bg-transparent px-3 py-10 sm:px-4 sm:py-20 lg:py-28">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-3xl border border-[#D4AF37]/45 bg-[#25040B]/85 p-4 shadow-2xl backdrop-blur-md sm:p-8 lg:p-14"
        >
          {/* Top Golden Bell Icon */}
          <div className="w-16 h-16 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#F7E2B5] flex items-center justify-center mx-auto mb-6 shadow-lg">
            <Bell className="w-8 h-8 text-[#D4AF37] animate-pulse" />
          </div>

          <span className="font-hindi text-xl sm:text-2xl text-[#F7E2B5] block mb-2">
            तारीख राखून ठेवा
          </span>

          <h2 className="font-hindi text-2xl sm:text-4xl text-[#FFFDF9] font-semibold mb-4">
            {reminder.title}
          </h2>

          <p className="font-hindi text-base sm:text-lg text-[#F5E6CC] mb-8 max-w-lg mx-auto leading-relaxed">
            {reminder.subtitle}
          </p>

          {/* Three-layer month calendar */}
          <div className="relative mx-auto mb-8 max-w-lg px-2 pb-8 pt-1">
            <div className="absolute inset-x-8 bottom-1 top-5 translate-y-5 rounded-3xl border border-[#D4AF37]/35 bg-[#160206]/90 shadow-xl" />
            <div className="absolute inset-x-4 bottom-2 top-2 translate-y-3 rounded-3xl border border-[#D4AF37]/45 bg-[#3D0814] shadow-lg" />
            <div className="relative rounded-3xl border border-[#D4AF37]/45 bg-[#25040B]/95 p-3 shadow-2xl sm:p-6">
              <div className="mb-3 flex items-center justify-between sm:mb-5">
                <button
                  type="button"
                  onClick={() => changeMonth(-1)}
                  aria-label="मागील महिना"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/40 text-[#F7E2B5] transition-colors hover:bg-[#D4AF37]/15"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <h3 className="font-hindi text-sm font-bold tracking-wide text-[#F7E2B5] sm:text-base">
                  {monthLabel}
                  {year === 2026 && month === 11 ? ' 💐' : ''}
                </h3>
                <button
                  type="button"
                  onClick={() => changeMonth(1)}
                  aria-label="पुढील महिना"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/40 text-[#F7E2B5] transition-colors hover:bg-[#D4AF37]/15"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              <div className="grid grid-cols-7 gap-1.5 text-center sm:gap-2">
                {marathiWeekdays.map((weekday) => (
                  <span
                    key={weekday}
                    className="pb-2 font-hindi text-xs font-semibold text-[#E8D1A7]/75 sm:text-sm"
                  >
                    {weekday}
                  </span>
                ))}

                {calendarDays.map((day, index) => {
                  const isEngagementDay =
                    year === 2026 && month === 11 && day === 6;

                  return (
                    <div
                      key={`${year}-${month}-${index}`}
                      aria-label={day ? `${monthLabel} ${toMarathiNumerals(day)}` : undefined}
                      aria-current={isEngagementDay ? 'date' : undefined}
                      className={`relative flex aspect-square items-center justify-center rounded-xl font-hindi text-sm transition-colors sm:text-base ${
                        isEngagementDay
                          ? 'bg-gradient-to-br from-[#E5C365] to-[#B38D28] font-bold text-[#25040B] shadow-lg ring-2 ring-[#F7E2B5]/50'
                          : day
                            ? 'text-[#FFFDF9]/85 hover:bg-[#D4AF37]/10'
                            : 'text-transparent'
                      }`}
                    >
                      {day && toMarathiNumerals(day)}
                      {isEngagementDay && (
                        <span className="absolute -right-1 -top-1 text-sm leading-none" aria-hidden="true">
                          ❤️
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Calendar Button */}
          <div className="mb-6">
            <a
              href={calendarUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 max-w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#E5C365] to-[#B38D28] px-4 py-3 text-center text-xs font-bold tracking-wide text-[#1E0308] shadow-xl transition-all duration-300 hover:-translate-y-0.5 hover:from-[#E5C365] hover:to-[#D4AF37] hover:shadow-2xl sm:gap-3 sm:px-9 sm:text-base"
            >
              <Calendar className="w-5 h-5 text-[#1E0308] group-hover:scale-110 transition-transform" />
              <span className="font-hindi">गूगल दिनदर्शिकेत तारीख जोडा</span>
            </a>
          </div>

          <p className="font-hindi text-xs sm:text-sm text-[#E8D1A7]/80 max-w-md mx-auto leading-relaxed">
            {reminder.instruction}
          </p>

          {/* Subtle Decorative Accents */}
          <div className="absolute -bottom-8 -right-8 w-28 h-28 rounded-full bg-[#D4AF37]/10 pointer-events-none" />
          <div className="absolute -top-8 -left-8 w-28 h-28 rounded-full bg-[#D4AF37]/10 pointer-events-none" />
        </motion.div>
      </div>
    </section>
  );
};
