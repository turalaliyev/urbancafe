import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import ImageWithFallback from './ImageWithFallback.jsx';

// The image drifts vertically as the frame crosses the viewport.
// `speed` is the drift as a fraction of the frame height (0.1 = subtle).
export default function ParallaxImage({ src, alt, speed = 0.1, className = '' }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [`${-speed * 100}%`, `${speed * 100}%`]);

  return (
    <div ref={ref} className={`parallax-frame ${className}`}>
      <motion.div className="parallax-inner" style={{ y }}>
        <ImageWithFallback src={src} alt={alt} />
      </motion.div>
    </div>
  );
}
