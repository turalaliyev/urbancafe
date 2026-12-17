import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

// Compact inner-page header with a parallax background image.
export default function PageHero({ eyebrow, title, script, image, alt }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '35%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-30%']);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section className="page-hero" ref={ref}>
      <motion.div className="page-hero-bg" style={{ y: bgY }}>
        {image && <img src={image} alt={alt || ''} />}
      </motion.div>
      <div className="page-hero-overlay" />
      <motion.div className="container page-hero-content" style={{ y: textY, opacity: fade }}>
        {eyebrow && <p className="eyebrow light">{eyebrow}</p>}
        <motion.h1
          className="display huge"
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          {title}
        </motion.h1>
        {script && <p className="script light">{script}</p>}
      </motion.div>
    </section>
  );
}
