import { motion } from 'framer-motion';
import { fadeUpVariants, VIEWPORT_ONCE } from '@/lib/animations';

interface SectionTitleProps {
  label?: string;
  title: string;
  goldWord?: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
}

export function SectionTitle({
  label,
  title,
  goldWord,
  subtitle,
  centered = true,
  light = false,
}: SectionTitleProps) {
  const titleParts = goldWord ? title.split(goldWord) : [title];

  return (
    <motion.div
      className={`mb-12 ${centered ? 'text-center' : 'text-left'}`}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.12 } },
      }}
    >
      {label && (
        <motion.p className="section-label mb-4" variants={fadeUpVariants}>
          ✦ {label} ✦
        </motion.p>
      )}

      <motion.h2
        className="heading-lg mb-4"
        style={{ color: light ? 'var(--cream)' : 'var(--maroon)' }}
        variants={fadeUpVariants}
      >
        {goldWord ? (
          <>
            {titleParts[0]}
            <span className="gold-text">{goldWord}</span>
            {titleParts[1]}
          </>
        ) : title}
      </motion.h2>

      {/* Gold Ornament */}
      <motion.div variants={fadeUpVariants} className={`flex items-center gap-3 mb-4 ${centered ? 'justify-center' : ''}`}>
        <div style={{ width: '60px', height: '1px', background: 'var(--gold)' }} />
        <span style={{ color: 'var(--gold)', fontSize: '1.2rem' }}>✦</span>
        <div style={{ width: '60px', height: '1px', background: 'var(--gold)' }} />
      </motion.div>

      {subtitle && (
        <motion.p
          className="text-base max-w-2xl leading-relaxed"
          style={{
            color: light ? 'rgba(253,248,240,0.7)' : 'var(--dark-muted)',
            margin: centered ? '0 auto' : '0',
          }}
          variants={fadeUpVariants}
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
}
