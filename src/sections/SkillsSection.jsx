import { motion } from 'framer-motion';
import Container from '../components/Container';
import SectionHeading from '../components/SectionHeading';
import { designSkills, softwareSkills } from '../data/siteData';
import { fadeUp, staggerContainer, staggerItem } from '../animations/motion';
import { useInViewOnce } from '../hooks/useInViewOnce';

export default function SkillsSection() {
  const [sectionRef, isInView] = useInViewOnce({ threshold: 0.2 });

  return (
    <section ref={sectionRef} className="section-shell" id="skills">
      <Container>
        <SectionHeading
          eyebrow="Skills"
          title="Tools, technique, and a sharp visual vocabulary."
          description="A premium designer needs more than software fluency. Vanessa combines technical precision with taste, speed, and a consistent eye for composition."
          align="center"
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[1.06fr_0.94fr]">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="glass-card rounded-[2rem] p-6 sm:p-8"
          >
            <motion.div variants={staggerItem} className="mb-6 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">Software Proficiency</h3>
              <span className="text-xs uppercase tracking-[0.24em] text-soft">Creative Suite</span>
            </motion.div>

            <div className="space-y-5">
              {softwareSkills.map((skill) => {
                const Icon = skill.icon;
                return (
                  <motion.div key={skill.name} variants={staggerItem} className="space-y-3">
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-accent">
                          <Icon />
                        </span>
                        <div>
                          <p className="text-sm font-medium text-white">{skill.name}</p>
                          <p className="text-xs uppercase tracking-[0.2em] text-soft">Expert level</p>
                        </div>
                      </div>
                      <span className="text-sm font-semibold text-white">{skill.level}%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-white/8">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: isInView ? `${skill.level}%` : '0%' }}
                        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                        className="h-full rounded-full bg-gradient-to-r from-accent via-electric to-accent"
                      />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="glass-card rounded-[2rem] p-6 sm:p-8"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">Design Capabilities</h3>
              <span className="text-xs uppercase tracking-[0.24em] text-soft">Specialties</span>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              {designSkills.map((skill) => (
                <span key={skill} className="chip px-4 py-2 text-[11px] tracking-[0.18em] text-white/85">
                  {skill}
                </span>
              ))}
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                'Brand systems with editorial balance.',
                'Creative direction that feels premium and clear.',
                'Production-ready layouts for print and digital.',
                'High-end retouching and composition polish.',
              ].map((item, index) => (
                <div key={item} className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-4">
                  <p className="text-xs uppercase tracking-[0.24em] text-soft">0{index + 1}</p>
                  <p className="mt-3 text-sm leading-7 text-white">{item}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
