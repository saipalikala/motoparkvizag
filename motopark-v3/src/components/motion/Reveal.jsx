import { motion } from 'framer-motion';

/**
 * Fade + translate-up on enter viewport.
 * Default delay 0 — pass delay (sec) to stagger siblings.
 */
export default function Reveal({ children, delay = 0, y = 20, className, as: Tag = 'div' }) {
  const MotionTag = motion[Tag] ?? motion.div;
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionTag>
  );
}
