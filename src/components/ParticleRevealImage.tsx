import React, { useCallback, useEffect, useRef, useState } from 'react';

interface ParticleRevealImageProps {
  src: string;
  alt: string;
  className: string;
  isActive: boolean;
  effect: 'spiral' | 'wave';
}

interface ParticleBase {
  targetX: number;
  targetY: number;
  size: number;
  color: string;
}

interface SpiralParticle extends ParticleBase {
  effect: 'spiral';
  startRadius: number;
  targetRadius: number;
  startAngle: number;
  targetAngle: number;
}

interface WaveParticle extends ParticleBase {
  effect: 'wave';
  startX: number;
  startY: number;
  phase: number;
  amplitude: number;
}

type RevealParticle = SpiralParticle | WaveParticle;

const REVEAL_DURATION_MS = 2200;
const MAX_SAMPLE_DIMENSION = 220;
const SAMPLE_STEP = 3;
const TAU = Math.PI * 2;

export const ParticleRevealImage: React.FC<ParticleRevealImageProps> = ({
  src,
  alt,
  className,
  isActive,
  effect,
}) => {
  const imageRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef = useRef<number | null>(null);
  const hasStartedRef = useRef(false);
  const [isRevealed, setIsRevealed] = useState(false);

  const startReveal = useCallback(() => {
    const image = imageRef.current;
    const canvas = canvasRef.current;
    if (!isActive || hasStartedRef.current || !image?.complete || !canvas) return;

    hasStartedRef.current = true;
    const scale = Math.min(
      1,
      MAX_SAMPLE_DIMENSION / Math.max(image.naturalWidth, image.naturalHeight)
    );
    const width = Math.max(1, Math.round(image.naturalWidth * scale));
    const height = Math.max(1, Math.round(image.naturalHeight * scale));
    const sourceCanvas = document.createElement('canvas');
    sourceCanvas.width = width;
    sourceCanvas.height = height;

    const sourceContext = sourceCanvas.getContext('2d', { willReadFrequently: true });
    const context = canvas.getContext('2d');
    if (!sourceContext || !context) {
      console.error('Could not create canvas contexts for the spiral image reveal.');
      setIsRevealed(true);
      return;
    }

    try {
      sourceContext.drawImage(image, 0, 0, width, height);
    } catch (error) {
      console.error('Could not prepare the image for the spiral reveal:', error);
      setIsRevealed(true);
      return;
    }

    let pixels: Uint8ClampedArray;
    try {
      pixels = sourceContext.getImageData(0, 0, width, height).data;
    } catch (error) {
      console.error('Could not read image pixels for the spiral reveal:', error);
      setIsRevealed(true);
      return;
    }

    const centerX = width / 2;
    const centerY = height / 2;
    const maxRadius = Math.hypot(width, height);
    const particles: RevealParticle[] = [];

    for (let y = 0; y < height; y += SAMPLE_STEP) {
      for (let x = 0; x < width; x += SAMPLE_STEP) {
        const pixelIndex = (y * width + x) * 4;
        const alpha = pixels[pixelIndex + 3];
        if (alpha < 72) continue;

        const targetX = x + SAMPLE_STEP / 2;
        const targetY = y + SAMPLE_STEP / 2;
        const dx = targetX - centerX;
        const dy = targetY - centerY;
        const targetRadius = Math.hypot(dx, dy);
        const targetAngle = Math.atan2(dy, dx);
        const base = {
          targetX,
          targetY,
          size: SAMPLE_STEP * (0.8 + alpha / 255 * 0.55),
          color: `rgba(${pixels[pixelIndex]}, ${pixels[pixelIndex + 1]}, ${pixels[pixelIndex + 2]}, ${alpha / 255})`,
        };

        if (effect === 'spiral') {
          const turns = 1.4 + Math.random() * 0.6;
          particles.push({
            ...base,
            effect,
            startRadius: Math.max(targetRadius, maxRadius * (0.55 + Math.random() * 0.6)),
            targetRadius,
            startAngle: targetAngle + TAU * turns,
            targetAngle,
          });
        } else {
          particles.push({
            ...base,
            effect,
            startX: width * (1.2 + Math.random() * 0.35),
            startY: targetY,
            phase: Math.random() * TAU,
            amplitude: height * (0.08 + Math.random() * 0.08),
          });
        }
      }
    }

    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

    const startedAt = performance.now();
    const drawFrame = (now: number) => {
      const progress = Math.min(1, (now - startedAt) / REVEAL_DURATION_MS);
      context.clearRect(0, 0, width, height);

      for (const particle of particles) {
        let x: number;
        let y: number;

        if (particle.effect === 'spiral') {
          const eased = 1 - Math.pow(1 - progress, 3);
          const radius =
            particle.startRadius + (particle.targetRadius - particle.startRadius) * eased;
          const angle =
            particle.targetAngle + (particle.startAngle - particle.targetAngle) * (1 - eased);
          x = centerX + radius * Math.cos(angle);
          y = centerY + radius * Math.sin(angle);
        } else {
          const eased = 0.5 - 0.5 * Math.cos(progress * Math.PI);
          const phase =
            TAU * progress * 1.8 +
            particle.targetX * 0.055 +
            particle.targetY * 0.035 +
            particle.phase;
          x =
            particle.startX +
            (particle.targetX - particle.startX) * eased +
            Math.cos(phase) * particle.amplitude * 0.18 * (1 - eased);
          y =
            particle.startY +
            (particle.targetY - particle.startY) * eased +
            Math.sin(phase) * particle.amplitude * (1 - eased);
        }

        context.fillStyle = particle.color;
        context.fillRect(x, y, particle.size, particle.size);
      }

      if (progress < 1) {
        frameRef.current = window.requestAnimationFrame(drawFrame);
      } else {
        frameRef.current = null;
        context.clearRect(0, 0, width, height);
        setIsRevealed(true);
      }
    };

    frameRef.current = window.requestAnimationFrame(drawFrame);
  }, [isActive]);

  useEffect(() => {
    startReveal();
    return () => {
      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
      }
    };
  }, [startReveal]);

  return (
    <div className={`particle-reveal-image ${className}`}>
      <img
        ref={imageRef}
        src={src}
        alt={alt}
        className={`particle-reveal-image__source transition-opacity duration-300 ${
          isRevealed ? 'opacity-100' : 'opacity-0'
        }`}
        loading="eager"
        onLoad={startReveal}
        onError={() => {
          console.error(`Could not load groom portrait: ${src}`);
          setIsRevealed(true);
        }}
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`particle-reveal-image__particles ${
          isActive && !isRevealed ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
};
