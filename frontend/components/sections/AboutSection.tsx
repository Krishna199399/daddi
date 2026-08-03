'use client';

import { useRef, useEffect } from 'react';
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { fadeUpVariants, staggerContainerVariants, VIEWPORT_ONCE } from '@/lib/animations';
import type { About } from '@/lib/api';

const DEFAULT_ABOUT: About = {
  _id: '1',
  tagline: '125+ Years of Timeless Craftsmanship, Purity, and Tradition',
  storyHtml: `<p>Daddi Jewellers has been a cornerstone of Parbhani's jewellery heritage for over 125 years. What began as a modest workshop has evolved into a symbol of trust, artistry, and timeless elegance. Every piece we craft carries the weight of generations — the skilled hands, the pure gold, and the stories of families who have adorned themselves with our creations through the most precious moments of their lives.</p>`,
  stats: [
    { label: 'Years of Legacy', value: '125' },
    { label: 'Happy Families', value: '50000' },
    { label: 'Unique Designs', value: '10000' },
    { label: 'Gold Purity', value: '100' },
  ],
  teamPhotos: [],
};

function AnimatedCounter({ value, suffix = '' }: { value: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { duration: 2000, bounce: 0 });
  const numericValue = parseInt(value.replace(/[^0-9]/g, ''));

  useEffect(() => {
    if (isInView) motionValue.set(numericValue);
  }, [isInView, motionValue, numericValue]);

  useEffect(() => {
    return spring.on('change', (v) => {
      if (ref.current) ref.current.textContent = Math.floor(v).toLocaleString('en-IN');
    });
  }, [spring]);

  return <span ref={ref}>0</span>;
}

const statSuffixes: Record<string, string> = {
  'Years of Legacy': '+',
  'Happy Families': '+',
  'Unique Designs': '+',
  'Gold Purity': '%',
};

interface AboutSectionProps {
  about?: About;
}

export function AboutSection({ about }: AboutSectionProps) {
  const data = about || DEFAULT_ABOUT;

  return (
    <section id="about" className="section-py" style={{ background: 'var(--cream)' }}>
      <div className="container">
        <SectionTitle
          label="Our Heritage"
          title="Our Legacy of "
          goldWord="Elegance"
          subtitle="125+ Years of Timeless Craftsmanship, Purity, and Tradition"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Story */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            variants={staggerContainerVariants}
          >
            <motion.div
              variants={fadeUpVariants}
              className="text-base leading-relaxed mb-6"
              style={{ color: 'var(--dark-muted)' }}
              dangerouslySetInnerHTML={{ __html: data.storyHtml }}
            />
            <motion.blockquote
              variants={fadeUpVariants}
              className="border-l-2 pl-6 py-2 italic font-serif text-xl"
              style={{ borderColor: 'var(--gold)', color: 'var(--maroon)' }}
            >
              "Every piece tells a story. Every story carries a legacy."
            </motion.blockquote>
            <motion.div variants={fadeUpVariants} className="mt-8">
              <a href="#contact" className="btn-primary">
                Visit Our Store →
              </a>
            </motion.div>
          </motion.div>

          {/* Visual */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <div
              className="aspect-square rounded-2xl overflow-hidden relative"
              style={{ boxShadow: '0 30px 80px rgba(90,21,48,0.25)' }}
            >
              {/* Gold border frame */}
              <div
                className="absolute inset-0 rounded-2xl z-10 pointer-events-none"
                style={{ border: '1px solid rgba(201,148,58,0.3)' }}
              />
              <div
                className="w-full h-full"
                style={{
                  background: 'linear-gradient(135deg, var(--maroon) 0%, var(--maroon-deep) 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <div className="text-center p-12">
                  <p className="font-script text-7xl mb-4" style={{ color: 'var(--gold-light)', fontFamily: 'Great Vibes, cursive' }}>
                    Since 1900
                  </p>
                  <div style={{ width: '80px', height: '1px', background: 'var(--gold)', margin: '0 auto 1.5rem' }} />
                  <p className="font-serif text-xl" style={{ color: 'var(--cream)' }}>
                    Crafting Timeless Memories
                  </p>
                  <p className="text-sm mt-2" style={{ color: 'rgba(253,248,240,0.5)' }}>
                    Parbhani, Maharashtra
                  </p>
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <motion.div
              className="absolute -bottom-6 -left-6 rounded-2xl p-5 text-center"
              style={{
                background: 'linear-gradient(135deg, var(--gold-dark), var(--gold))',
                boxShadow: '0 20px 50px rgba(201,148,58,0.35)',
                minWidth: '130px',
              }}
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
            >
              <p className="font-serif text-4xl font-bold" style={{ color: 'var(--maroon-deep)' }}>125+</p>
              <p className="text-xs font-semibold tracking-wider uppercase" style={{ color: 'var(--maroon-deep)' }}>Years</p>
            </motion.div>
          </motion.div>
        </div>

        {/* Stats Grid */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={staggerContainerVariants}
        >
          {data.stats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={fadeUpVariants}
              className="text-center p-8 rounded-2xl glass-card"
              style={{ background: 'var(--maroon)', border: '1px solid rgba(201,148,58,0.2)' }}
              whileHover={{ y: -4, transition: { duration: 0.3 } }}
            >
              <p className="counter-number mb-2">
                <AnimatedCounter value={stat.value} />
                <span>{statSuffixes[stat.label] || '+'}</span>
              </p>
              <p className="text-sm tracking-wider uppercase" style={{ color: 'rgba(253,248,240,0.6)' }}>
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
