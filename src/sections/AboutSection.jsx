import { motion } from 'framer-motion';
import { FiArrowUpRight, FiLayers, FiPenTool, FiStar } from 'react-icons/fi';
import Container from '../components/Container';
import SectionHeading from '../components/SectionHeading';
import { aboutBullets } from '../data/siteData';
import { fadeUp, scaleIn, staggerContainer, staggerItem } from '../animations/motion';

const portraitImage =
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=1200&q=80';

export default function AboutSection() {
  return (
    <section className="section-shell" id="about">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <motion.div variants={scaleIn} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.35 }}>
            <div className="glass-card relative overflow-hidden rounded-[2rem] p-4 sm:p-5">
              <img src={portraitImage} alt="Vanessa portrait" className="h-[520px] w-full rounded-[1.5rem] object-cover" />
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                viewport={{ once: true }}
                className="absolute bottom-6 left-6 right-6 rounded-[1.5rem] border border-white/10 bg-black/35 p-5 backdrop-blur-xl"
              >
                <div className="flex items-center gap-3 text-white">
                  <FiStar className="text-accent" />
                  <p className="text-sm font-semibold uppercase tracking-[0.24em]">7+ Years of Experience</p>
                </div>
                <p className="mt-3 max-w-sm text-sm leading-6 text-soft">
                  A design partner focused on premium identity systems, elegant storytelling, and polished visual systems.
                </p>
              </motion.div>
            </div>
          </motion.div>

          <div className="space-y-8">
            <SectionHeading
              eyebrow="About Vanessa"
              title="Design with clarity, taste, and intent."
              description="Vanessa creates refined visual identities and digital assets that blend strategic thinking with expressive design. Every project is built to feel polished, memorable, and ready to perform across modern channels."
            />

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className="grid gap-4 sm:grid-cols-2"
            >
              {[
                { icon: FiLayers, title: 'Creative Systems', text: 'Flexible layouts that remain elegant across print, social, and digital touchpoints.' },
                { icon: FiPenTool, title: 'Typography-Led', text: 'Strong hierarchy and spacing create a premium, editorial feeling.' },
              ].map((item) => (
                <motion.div key={item.title} variants={staggerItem} className="glass-card rounded-[1.75rem] p-5">
                  <item.icon className="text-xl text-accent" />
                  <h3 className="mt-4 text-lg font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-soft">{item.text}</p>
                </motion.div>
              ))}
            </motion.div>

            <motion.p variants={fadeUp} className="max-w-2xl text-base leading-8 text-soft">
              Her process balances brand strategy, visual mood, and sharp execution. The result is work that feels deliberate,
              contemporary, and easy for clients to grow with over time.
            </motion.p>

            <motion.ul
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              className="grid gap-4"
            >
              {aboutBullets.map((item) => (
                <motion.li key={item} variants={staggerItem} className="flex items-start gap-3 text-sm leading-7 text-soft">
                  <span className="mt-2 h-2.5 w-2.5 rounded-full bg-gradient-to-br from-accent to-electric" />
                  <span>{item}</span>
                </motion.li>
              ))}
            </motion.ul>

            <a href="#portfolio" className="btn-secondary w-fit">
              Explore Selected Projects <FiArrowUpRight />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
