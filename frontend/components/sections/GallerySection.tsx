'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { staggerContainerVariants, fadeUpVariants, VIEWPORT_ONCE } from '@/lib/animations';
import type { GalleryItem } from '@/lib/api';

const FALLBACK_GALLERY: GalleryItem[] = [
  { _id: '1', image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&q=80', caption: 'Bridal Necklace', category: 'bridal', order: 1 },
  { _id: '2', image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&q=80', caption: 'Gold Bangles', category: 'bangles', order: 2 },
  { _id: '3', image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&q=80', caption: 'Jhumka Earrings', category: 'earrings', order: 3 },
  { _id: '4', image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&q=80', caption: 'Diamond Ring', category: 'rings', order: 4 },
  { _id: '5', image: 'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=600&q=80', caption: 'Gold Pendant', category: 'pendants', order: 5 },
  { _id: '6', image: 'https://images.unsplash.com/photo-1573408301185-9519f94816b5?w=600&q=80', caption: 'Mangalsutra', category: 'mangalsutra', order: 6 },
  { _id: '7', image: 'https://images.unsplash.com/photo-1576022162879-f97c45dda085?w=600&q=80', caption: 'Traditional Set', category: 'bridal', order: 7 },
  { _id: '8', image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&q=80', caption: 'Gold Earrings', category: 'earrings', order: 8 },
];

interface GallerySectionProps {
  gallery?: GalleryItem[];
}

export function GallerySection({ gallery }: GallerySectionProps) {
  const data = gallery && gallery.length > 0 ? gallery : FALLBACK_GALLERY;
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  return (
    <section id="gallery" className="section-py" style={{ background: 'var(--maroon-deep)' }}>
      <div className="container">
        <SectionTitle
          label="Gallery"
          title="Glimpses of "
          goldWord="Elegance"
          subtitle="A curated collection of our finest craftsmanship"
          light
        />

        {/* Masonry Grid */}
        <div className="masonry-grid mt-12">
          {data.map((item, i) => (
            <motion.div
              key={item._id}
              className="masonry-item group cursor-pointer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.5 }}
              onClick={() => setSelected(item)}
            >
              <div className="relative overflow-hidden rounded-lg">
                <img
                  src={item.image}
                  alt={item.caption}
                  className="w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  style={{ display: 'block' }}
                />
                {/* Hover overlay */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
                  style={{ background: 'rgba(90,21,48,0.7)' }}
                >
                  <div className="text-center p-4">
                    <ZoomIn style={{ color: 'var(--gold)', margin: '0 auto 0.5rem' }} size={28} />
                    <p className="font-serif text-sm" style={{ color: 'var(--cream)' }}>{item.caption}</p>
                  </div>
                </div>
                {/* Gold border on hover */}
                <div
                  className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{ border: '2px solid rgba(201,148,58,0.6)' }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: 'rgba(10,0,6,0.95)', backdropFilter: 'blur(20px)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="relative max-w-4xl max-h-[90vh]"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.34, 1.56, 0.64, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selected.image}
                alt={selected.caption}
                className="rounded-xl object-contain max-h-[80vh] max-w-full"
                style={{ border: '1px solid rgba(201,148,58,0.3)', boxShadow: '0 30px 80px rgba(0,0,0,0.5)' }}
              />
              <p className="text-center mt-4 font-serif text-lg" style={{ color: 'var(--gold)' }}>
                {selected.caption}
              </p>
              <button
                onClick={() => setSelected(null)}
                className="absolute -top-4 -right-4 w-10 h-10 rounded-full flex items-center justify-center"
                style={{ background: 'var(--gold)', color: 'var(--maroon-deep)' }}
              >
                <X size={18} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
