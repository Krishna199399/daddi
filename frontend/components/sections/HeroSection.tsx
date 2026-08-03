'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Banner } from '@/lib/api';

const FALLBACK_BANNERS: Banner[] = [
  {
    _id: '1',
    title: 'Whispers of Gold,',
    subtitle: 'Echoes of You.',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=1920&q=80',
    ctaText: 'Explore Collection',
    ctaLink: '#collections',
    order: 1,
    active: true,
  },
  {
    _id: '2',
    title: 'Crafted with Legacy,',
    subtitle: 'Worn with Pride.',
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1920&q=80',
    ctaText: 'Our Story',
    ctaLink: '#about',
    order: 2,
    active: true,
  },
  {
    _id: '3',
    title: 'Timeless Elegance,',
    subtitle: 'Modern Grace.',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=1920&q=80',
    ctaText: 'View Gallery',
    ctaLink: '#gallery',
    order: 3,
    active: true,
  },
];

interface HeroSectionProps {
  banners?: Banner[];
}

export function HeroSection({ banners }: HeroSectionProps) {
  const data = banners && banners.length > 0 ? banners : FALLBACK_BANNERS;
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // ─── Gold Particle Canvas ────────────────────────────────────────────────
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const particles: {
      x: number; y: number; vx: number; vy: number;
      size: number; alpha: number; color: string;
    }[] = [];

    const colors = ['#C9943A', '#E8B84B', '#F0D580', '#9B7020'];

    for (let i = 0; i < 120; i++) {
      particles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 0.5,
        vy: -Math.random() * 0.8 - 0.2,
        size: Math.random() * 2.5 + 0.5,
        alpha: Math.random() * 0.6 + 0.1,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    let animFrame: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= 0.001;
        if (p.y < -10 || p.alpha <= 0) {
          p.x = Math.random() * canvas.width;
          p.y = canvas.height + 10;
          p.alpha = Math.random() * 0.6 + 0.1;
        }
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
      animFrame = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animFrame);
      window.removeEventListener('resize', resize);
    };
  }, []);

  // ─── Auto-advance ────────────────────────────────────────────────────────
  const next = useCallback(() => {
    setDirection(1);
    setCurrent((c) => (c + 1) % data.length);
  }, [data.length]);

  const prev = useCallback(() => {
    setDirection(-1);
    setCurrent((c) => (c - 1 + data.length) % data.length);
  }, [data.length]);

  useEffect(() => {
    intervalRef.current = setInterval(next, 5000);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [next]);

  const slideVariants = {
    enter: (dir: number) => ({ x: dir > 0 ? '100%' : '-100%', opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? '-30%' : '30%', opacity: 0 }),
  };

  const banner = data[current];

  return (
    <section id="home" className="relative h-screen min-h-[600px] overflow-hidden">
      {/* Particle Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-10 pointer-events-none"
        style={{ mixBlendMode: 'screen' }}
      />

      {/* Slides */}
      <AnimatePresence custom={direction} mode="sync">
        <motion.div
          key={current}
          className="absolute inset-0"
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* Background Image with Ken Burns */}
          <motion.div
            className="absolute inset-0"
            initial={{ scale: 1 }}
            animate={{ scale: 1.08 }}
            transition={{ duration: 6, ease: 'linear' }}
            style={{
              backgroundImage: `url(${banner.image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
          {/* Overlays */}
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(42,6,24,0.85) 0%, rgba(42,6,24,0.5) 50%, rgba(42,6,24,0.3) 100%)' }} />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(42,6,24,0.8) 0%, transparent 60%)' }} />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="container relative z-20 h-full flex flex-col justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={`content-${current}`}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1], delay: 0.2 }}
            className="max-w-3xl"
          >
            <motion.p
              className="section-label mb-4"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              ✦ Daddi Jewellers · Est. 1900 ✦
            </motion.p>

            <h1 className="heading-xl mb-2" style={{ color: 'var(--cream)' }}>
              {banner.title}
            </h1>
            <h1 className="heading-xl mb-6 gold-text">
              {banner.subtitle}
            </h1>

            <p className="text-lg mb-8" style={{ color: 'rgba(253,248,240,0.75)' }}>
              125+ Years of Timeless Craftsmanship, Purity & Tradition
            </p>

            <div className="flex gap-4 flex-wrap">
              <a href={banner.ctaLink} className="btn-primary">
                {banner.ctaText}
                <span>→</span>
              </a>
              <a href="#about" className="btn-outline">
                Our Legacy
              </a>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prev}
        className="absolute left-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300"
        style={{ background: 'rgba(201,148,58,0.15)', border: '1px solid rgba(201,148,58,0.4)', color: 'var(--gold)' }}
        aria-label="Previous slide"
      >
        <ChevronLeft size={20} />
      </button>
      <button
        onClick={next}
        className="absolute right-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300"
        style={{ background: 'rgba(201,148,58,0.15)', border: '1px solid rgba(201,148,58,0.4)', color: 'var(--gold)' }}
        aria-label="Next slide"
      >
        <ChevronRight size={20} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {data.map((_, i) => (
          <button
            key={i}
            onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
            aria-label={`Go to slide ${i + 1}`}
            style={{
              width: i === current ? '32px' : '8px',
              height: '8px',
              borderRadius: '4px',
              background: i === current ? 'var(--gold)' : 'rgba(201,148,58,0.3)',
              border: 'none',
              cursor: 'none',
              transition: 'all 0.3s ease',
            }}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 right-8 z-20 flex flex-col items-center gap-2"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
      >
        <div style={{ width: '1px', height: '40px', background: 'linear-gradient(to bottom, var(--gold), transparent)' }} />
        <span className="text-xs tracking-widest uppercase" style={{ color: 'var(--gold)', writingMode: 'vertical-rl' }}>Scroll</span>
      </motion.div>
    </section>
  );
}
