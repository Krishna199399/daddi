'use client';

import { motion } from 'framer-motion';
import { Shield, Star, Award } from 'lucide-react';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { staggerContainerVariants, scaleUpVariants, VIEWPORT_ONCE } from '@/lib/animations';

const values = [
  {
    icon: Shield,
    title: 'Uncompromising Purity',
    description: 'Every piece is BIS Hallmarked, guaranteeing 22KT and 24KT gold purity. We have built our 125-year reputation on the unshakeable promise of authenticity.',
    accent: 'Hallmark Certified',
  },
  {
    icon: Star,
    title: 'Artisan Craftsmanship',
    description: 'Our master craftsmen bring decades of expertise, blending age-old traditional techniques with contemporary designs to create truly timeless jewellery.',
    accent: 'Heritage Crafted',
  },
  {
    icon: Award,
    title: 'Legacy of Trust',
    description: 'Serving over 50,000 families across three generations, Daddi Jewellers has become synonymous with trust, transparency, and exceptional value.',
    accent: 'Family Trusted',
  },
];

export function ValuesSection() {
  return (
    <section
      id="values"
      className="section-py"
      style={{ background: 'linear-gradient(135deg, var(--maroon-deep) 0%, var(--maroon) 100%)' }}
    >
      <div className="container">
        <SectionTitle
          label="Why Choose Us"
          title="Built on "
          goldWord="Values"
          subtitle="Three pillars that have defined our legacy for over 125 years"
          light
        />

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12"
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={staggerContainerVariants}
        >
          {values.map((value, i) => (
            <motion.div
              key={value.title}
              variants={scaleUpVariants}
              className="glass-card p-8 group relative overflow-hidden"
              whileHover="hover"
            >
              {/* Background gradient on hover */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
                style={{ background: 'linear-gradient(135deg, rgba(201,148,58,0.05) 0%, rgba(201,148,58,0.02) 100%)' }}
              />

              {/* Top accent line */}
              <div
                className="absolute top-0 left-8 right-8 h-px origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"
                style={{ background: 'linear-gradient(to right, var(--gold), transparent)' }}
              />

              {/* Icon */}
              <motion.div
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 relative z-10"
                style={{
                  background: 'linear-gradient(135deg, rgba(201,148,58,0.2), rgba(201,148,58,0.05))',
                  border: '1px solid rgba(201,148,58,0.3)',
                }}
                whileHover={{ rotate: 5, scale: 1.1 }}
                transition={{ duration: 0.3 }}
              >
                <value.icon size={24} style={{ color: 'var(--gold)' }} />
              </motion.div>

              {/* Badge */}
              <span
                className="inline-block text-xs px-3 py-1 rounded-full mb-4 font-semibold tracking-wider uppercase relative z-10"
                style={{ background: 'rgba(201,148,58,0.15)', color: 'var(--gold)' }}
              >
                {value.accent}
              </span>

              <h3
                className="font-serif text-xl font-semibold mb-4 relative z-10"
                style={{ color: 'var(--cream)' }}
              >
                {value.title}
              </h3>

              <p className="text-sm leading-relaxed relative z-10" style={{ color: 'rgba(253,248,240,0.65)' }}>
                {value.description}
              </p>

              {/* Number accent */}
              <div
                className="absolute -bottom-4 -right-4 text-8xl font-serif font-bold opacity-[0.04] group-hover:opacity-[0.07] transition-opacity duration-500"
                style={{ color: 'var(--gold-light)' }}
              >
                {String(i + 1).padStart(2, '0')}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
