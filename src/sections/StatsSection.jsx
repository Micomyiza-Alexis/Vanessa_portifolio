import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import Container from '../components/Container';
import SectionHeading from '../components/SectionHeading';
import { useCountUp } from '../hooks/useCountUp';
import { useInViewOnce } from '../hooks/useInViewOnce';
import { stats } from '../data/siteData';
import { fadeUp, staggerContainer, staggerItem } from '../animations/motion';

function StatCard({ stat, isActive }) {
  const Icon = stat.icon;
  const count = useCountUp(stat.value, isActive, 1600);

  return (
    <motion.article variants={staggerItem} className="glass-card rounded-[1.75rem] p-6 sm:p-7">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-3xl font-black text-white sm:text-4xl">
            {count}
            <span className="text-accent">+</span>
          </p>
          <p className="mt-2 text-sm uppercase tracking-[0.22em] text-soft">{stat.label}</p>
        </div>
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-accent">
          <Icon size={20} />
        </div>
      </div>
      <div className="mt-8 h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      <p className="mt-4 text-sm leading-7 text-soft">
        A focused process that balances visual taste with client-ready execution.
      </p>
    </motion.article>
  );
}

export default function StatsSection() {
  const [sectionRef, isInView] = useInViewOnce({ threshold: 0.2 });
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    if (isInView) {
      setHasEntered(true);
    }
  }, [isInView]);

  return (
    <section ref={sectionRef} className="section-shell" id="stats">
      <Container>
        <SectionHeading
          eyebrow="Experience"
          title="Results that feel measured, sharp, and intentional."
          description="A compact snapshot of the scale and consistency behind Vanessa’s design practice."
          align="center"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4"
        >
          {stats.map((stat) => (
            <StatCard key={stat.label} stat={stat} isActive={hasEntered} />
          ))}
        </motion.div>

        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} className="mt-8">
          <div className="glass-card rounded-[2rem] px-6 py-5 sm:px-8 sm:py-6">
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                'Editorial-level composition.',
                'Fast, polished delivery.',
                'Premium systems for modern brands.',
              ].map((item) => (
                <div key={item} className="rounded-[1.4rem] border border-white/10 bg-white/[0.04] px-4 py-4 text-sm text-soft">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
