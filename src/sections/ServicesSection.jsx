import { motion } from 'framer-motion';
import Container from '../components/Container';
import SectionHeading from '../components/SectionHeading';
import { services } from '../data/siteData';
import { cardHover, staggerContainer, staggerItem } from '../animations/motion';

export default function ServicesSection() {
  return (
    <section className="section-shell" id="services">
      <Container>
        <SectionHeading
          eyebrow="Services"
          title="A refined service list for brands that want to look premium."
          description="From logos to motion-aware campaign visuals, the work is structured to feel both creative and commercially useful."
          align="center"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-3"
        >
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <motion.article key={service.title} variants={staggerItem} whileHover="hover" initial="rest" animate="rest">
                <motion.div
                  variants={cardHover}
                  className="glass-card h-full rounded-[1.75rem] p-6 transition-all duration-300"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-accent/20 bg-accent/10 text-xl text-accent">
                      <Icon />
                    </span>
                    <span className="chip">Premium</span>
                  </div>
                  <h3 className="mt-6 text-xl font-semibold text-white">{service.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-soft">{service.description}</p>
                </motion.div>
              </motion.article>
            );
          })}
        </motion.div>
      </Container>
    </section>
  );
}
