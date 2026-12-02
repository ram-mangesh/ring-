import React from 'react';
import { motion } from 'framer-motion';

export const RingReveal: React.FC = () => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.5 }}
    role="img"
    aria-label="उघडलेल्या अंगठीच्या पेटीतून विवाहाची अंगठी वर येत आहे"
    className="absolute inset-0 z-[60] flex items-center justify-center overflow-hidden"
    style={{
      background:
        'radial-gradient(circle at center, rgba(138,39,60,0.5), #3D0814 54%, #160207 100%)',
    }}
  >
    <div className="flex w-full flex-col items-center justify-center gap-2 px-4">
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-full text-center font-hindi text-[clamp(1.5rem,8vw,5rem)] font-semibold leading-tight text-[#F7E2B5] [text-wrap:balance] drop-shadow-[0_2px_12px_rgba(212,175,55,0.5)]"
      >
        ✧༺॥ साखरपुडा समारंभ ॥༻✧
      </motion.p>
      <motion.svg
        viewBox="0 0 320 300"
        className="w-[min(82vw,22rem)] overflow-visible"
        initial={{ y: 18, scale: 0.92 }}
        animate={{ y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        aria-hidden="true"
      >
      <defs>
        <linearGradient id="ring-box-velvet" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#741C31" />
          <stop offset="100%" stopColor="#2B0610" />
        </linearGradient>
        <linearGradient id="ring-box-gold" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#FFF0BD" />
          <stop offset="48%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#A48028" />
        </linearGradient>
        <radialGradient id="ring-box-glow">
          <stop offset="0%" stopColor="#F7E2B5" stopOpacity=".55" />
          <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="160" cy="225" rx="112" ry="31" fill="url(#ring-box-glow)" />
      <motion.g
        initial={{ rotateX: 0 }}
        animate={{ rotateX: -58 }}
        transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformBox: 'view-box', transformOrigin: '160px 158px' }}
      >
        <path
          d="M75 144 160 107l85 37-85 39z"
          fill="url(#ring-box-velvet)"
          stroke="url(#ring-box-gold)"
          strokeWidth="3"
        />
        <path d="m93 143 67-29 67 29-67 30z" fill="#26050D" opacity=".8" />
      </motion.g>

      <path
        d="m72 151 88 39 88-39v67l-88 42-88-42z"
        fill="url(#ring-box-velvet)"
        stroke="url(#ring-box-gold)"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="m72 151 88 39v70l-88-42z" fill="#4A0E17" opacity=".7" />
      <path d="m160 190 88-39v67l-88 42z" fill="#25040B" opacity=".48" />
      <path
        d="m82 157 78 34 78-34"
        fill="none"
        stroke="#F7E2B5"
        strokeOpacity=".65"
        strokeWidth="2"
      />
      <path d="m81 218 79 38 79-38" fill="none" stroke="#D4AF37" strokeOpacity=".6" strokeWidth="2" />

      <motion.g
        initial={{ y: 38, opacity: 0, scale: 0.72 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 1.1, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformBox: 'view-box', transformOrigin: '160px 160px' }}
      >
        <ellipse
          cx="160"
          cy="153"
          rx="27"
          ry="35"
          fill="rgba(212,175,55,0.08)"
          stroke="url(#ring-box-gold)"
          strokeWidth="9"
        />
        <ellipse
          cx="160"
          cy="153"
          rx="20"
          ry="28"
          fill="none"
          stroke="#FFF0BD"
          strokeOpacity=".8"
          strokeWidth="1.5"
        />
        <path
          d="m148 119 12-17 12 17-12 9z"
          fill="#F7E2B5"
          stroke="url(#ring-box-gold)"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="m160 102 7 17h-14z" fill="#fffdf2" opacity=".9" />
        <path
          d="m160 96 1.5 5.5L167 103l-5.5 1.5L160 110l-1.5-5.5L153 103l5.5-1.5z"
          fill="#FFF8DB"
        />
      </motion.g>

      <motion.path
        d="m237 96 2 7 7 2-7 2-2 7-2-7-7-2 7-2z"
        fill="#F7E2B5"
        initial={{ opacity: 0, scale: 0.4 }}
        animate={{ opacity: [0, 1, 0.45], scale: [0.4, 1, 0.75] }}
        transition={{ duration: 1.8, delay: 1.4, repeat: Infinity, repeatType: 'mirror' }}
      />
      <motion.path
        d="m82 112 1.5 5 5 1.5-5 1.5-1.5 5-1.5-5-5-1.5 5-1.5z"
        fill="#D4AF37"
        initial={{ opacity: 0, scale: 0.4 }}
        animate={{ opacity: [0, 0.9, 0.35], scale: [0.4, 1, 0.7] }}
        transition={{ duration: 1.6, delay: 1.7, repeat: Infinity, repeatType: 'mirror' }}
      />
      </motion.svg>
    </div>
  </motion.div>
);
