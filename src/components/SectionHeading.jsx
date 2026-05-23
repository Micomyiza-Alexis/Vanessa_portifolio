import { motion } from 'framer-motion';
import { fadeUp, staggerContainer, staggerItem } from '../animations/motion';

export default function SectionHeading({ eyebrow, title, description, align = 'left' }) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
      className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}
    >
      {eyebrow ? (
        <motion.p variants={staggerItem} className="chip mb-4">
          {eyebrow}
        </motion.p>
      ) : null}
      <motion.h2
        variants={staggerItem}
        className="font-heading text-3xl font-black uppercase tracking-[0.08em] text-white sm:text-4xl lg:text-5xl"
      >
        {title}
      </motion.h2>
      {description ? (
        <motion.p variants={fadeUp} className="mt-4 text-sm leading-7 text-soft sm:text-base">
          {description}
        </motion.p>
      ) : null}
    </motion.div>
  );
}
