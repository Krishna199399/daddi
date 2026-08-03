'use client';

import { motion } from 'framer-motion';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { staggerContainerVariants, fadeUpVariants, VIEWPORT_ONCE } from '@/lib/animations';

const YOUTUBE_IDS = [
  'dQw4w9WgXcQ', // Replace with actual Daddi Jewellers YouTube video IDs
  'dQw4w9WgXcQ',
  'dQw4w9WgXcQ',
];

export function VideosSection() {
  return (
    <section id="videos" className="section-py" style={{ background: 'var(--cream-dark)' }}>
      <div className="container">
        <SectionTitle
          label="Watch & Explore"
          title="Our "
          goldWord="Stories"
          subtitle="Watch our jewellery come to life — craftsmanship, collections, and moments of joy"
        />

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12"
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={staggerContainerVariants}
        >
          {YOUTUBE_IDS.map((id, i) => (
            <motion.div
              key={i}
              variants={fadeUpVariants}
              className="rounded-2xl overflow-hidden shadow-lg group"
              style={{ border: '1px solid rgba(90,21,48,0.1)' }}
              whileHover={{ y: -6, transition: { duration: 0.3 } }}
            >
              <div className="relative" style={{ paddingBottom: '56.25%' }}>
                <iframe
                  className="absolute inset-0 w-full h-full"
                  src={`https://www.youtube.com/embed/${id}?rel=0&modestbranding=1`}
                  title={`Daddi Jewellers Video ${i + 1}`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
              <div className="p-4" style={{ background: 'white' }}>
                <p className="font-serif text-base" style={{ color: 'var(--maroon)' }}>
                  Daddi Jewellers — A Timeless Story
                </p>
                <p className="text-xs mt-1" style={{ color: 'var(--dark-muted)' }}>
                  Discover the art of fine jewellery
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="text-center mt-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={VIEWPORT_ONCE}
        >
          <a
            href="https://www.youtube.com/@daddijewellers"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            View More on YouTube →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
