'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { staggerContainerVariants, fadeUpVariants, VIEWPORT_ONCE } from '@/lib/animations';
import type { Category } from '@/lib/api';

const FALLBACK_CATEGORIES: Category[] = [
  { _id: '1', name: 'Necklaces', slug: 'necklaces', image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&q=80', description: 'Elegant gold necklaces for every occasion', order: 1, active: true },
  { _id: '2', name: 'Bangles & Bracelets', slug: 'bangles', image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&q=80', description: 'Traditional bangles and modern bracelets', order: 2, active: true },
  { _id: '3', name: 'Earrings', slug: 'earrings', image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&q=80', description: 'From studs to jhumkas — every style', order: 3, active: true },
  { _id: '4', name: 'Rings', slug: 'rings', image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&q=80', description: 'Engagement rings and wedding bands', order: 4, active: true },
  { _id: '5', name: 'Pendants', slug: 'pendants', image: 'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=600&q=80', description: 'Delicate pendants for everyday elegance', order: 5, active: true },
  { _id: '6', name: 'Mangalsutra', slug: 'mangalsutra', image: 'https://images.unsplash.com/photo-1573408301185-9519f94816b5?w=600&q=80', description: 'Sacred and beautiful mangalsutras', order: 6, active: true },
];

interface CollectionsSectionProps {
  categories?: Category[];
}

export function CollectionsSection({ categories }: CollectionsSectionProps) {
  const data = categories && categories.length > 0 ? categories : FALLBACK_CATEGORIES;
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const handleWhatsApp = (categoryName: string) => {
    const msg = encodeURIComponent(`Hi! I'm interested in your ${categoryName} collection. Can you share more details?`);
    window.open(`https://wa.me/919999999999?text=${msg}`, '_blank');
  };

  return (
    <section id="collections" className="section-py" style={{ background: 'var(--cream)' }}>
      <div className="container">
        <SectionTitle
          label="Our Collections"
          title="Explore Our "
          goldWord="Collections"
          subtitle="Handcrafted jewellery for every occasion — from everyday elegance to bridal magnificence"
        />

        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-12"
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={staggerContainerVariants}
        >
          {data.map((cat) => (
            <motion.div
              key={cat._id}
              variants={fadeUpVariants}
              className="group relative overflow-hidden rounded-2xl cursor-pointer"
              style={{
                aspectRatio: '3/4',
                boxShadow: hoveredId === cat._id
                  ? '0 25px 60px rgba(90,21,48,0.3)'
                  : '0 8px 30px rgba(0,0,0,0.1)',
                transition: 'box-shadow 0.4s ease',
              }}
              onMouseEnter={() => setHoveredId(cat._id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => handleWhatsApp(cat.name)}
            >
              {/* Image */}
              <div className="absolute inset-0">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>

              {/* Gradient overlay */}
              <div
                className="absolute inset-0 transition-opacity duration-400"
                style={{
                  background: 'linear-gradient(to top, rgba(42,6,24,0.9) 0%, rgba(42,6,24,0.4) 50%, transparent 100%)',
                  opacity: hoveredId === cat._id ? 1 : 0.7,
                }}
              />

              {/* Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <h3
                  className="font-serif text-xl font-semibold mb-1"
                  style={{ color: 'var(--cream)' }}
                >
                  {cat.name}
                </h3>
                <p
                  className="text-sm mb-4 leading-relaxed"
                  style={{
                    color: 'rgba(253,248,240,0.7)',
                    opacity: hoveredId === cat._id ? 1 : 0,
                    transform: hoveredId === cat._id ? 'translateY(0)' : 'translateY(10px)',
                    transition: 'all 0.3s ease',
                  }}
                >
                  {cat.description}
                </p>
                <div
                  style={{
                    opacity: hoveredId === cat._id ? 1 : 0,
                    transform: hoveredId === cat._id ? 'translateY(0)' : 'translateY(15px)',
                    transition: 'all 0.3s ease 0.05s',
                  }}
                >
                  <span className="btn-primary text-xs py-2 px-4 inline-flex">
                    Enquire on WhatsApp →
                  </span>
                </div>
              </div>

              {/* Gold corner accent */}
              <div
                className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center"
                style={{
                  background: 'rgba(201,148,58,0.2)',
                  border: '1px solid rgba(201,148,58,0.5)',
                  opacity: hoveredId === cat._id ? 0 : 1,
                  transition: 'opacity 0.3s ease',
                }}
              >
                <span style={{ color: 'var(--gold)', fontSize: '0.75rem' }}>✦</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
