import { AnimatePresence, motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import { FiArrowUpRight } from 'react-icons/fi';
import Container from '../components/Container';
import ProjectModal from '../components/ProjectModal';
import SectionHeading from '../components/SectionHeading';
import { cardHover, staggerContainer, staggerItem } from '../animations/motion';
import { portfolioCategories, projects } from '../data/siteData';

export default function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') {
      return projects;
    }

    return projects.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  return (
    <section className="section-shell" id="portfolio">
      <Container>
        <SectionHeading
          eyebrow="Portfolio"
          title="Selected work that feels polished, creative, and current."
          description="A curated collection of brand systems, visual campaigns, and interface concepts that reflect a strong eye for detail and modern composition."
          align="center"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-10 flex flex-wrap justify-center gap-3"
        >
          {portfolioCategories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <motion.button
                key={category}
                variants={staggerItem}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full border px-4 py-2 text-sm transition-all duration-300 ${
                  isActive
                    ? 'border-accent/50 bg-accent text-white shadow-accent'
                    : 'border-white/10 bg-white/[0.04] text-soft hover:border-white/20 hover:bg-white/8 hover:text-white'
                }`}
              >
                {category}
              </motion.button>
            );
          })}
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3"
        >
          {filteredProjects.map((project) => (
            <motion.button
              key={project.id}
              variants={staggerItem}
              whileHover="hover"
              initial="rest"
              animate="rest"
              onClick={() => setSelectedProject(project)}
              className="group text-left"
            >
              <motion.div variants={cardHover} className="glass-card overflow-hidden rounded-[1.9rem] p-4">
                <div className="relative overflow-hidden rounded-[1.5rem]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-72 w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                  <div className="absolute left-4 top-4 rounded-full border border-white/10 bg-black/35 px-3 py-1 text-xs uppercase tracking-[0.24em] text-white/80 backdrop-blur-md">
                    {project.category}
                  </div>
                </div>

                <div className="space-y-4 p-2 pt-5 sm:p-3 sm:pt-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-xl font-semibold text-white">{project.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-soft">{project.description}</p>
                    </div>
                    <FiArrowUpRight className="mt-1 shrink-0 text-lg text-accent transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.tools.map((tool) => (
                      <span key={tool} className="chip px-3 py-1.5 text-[10px] tracking-[0.18em] text-white/70">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.button>
          ))}
        </motion.div>

        <AnimatePresence>
          {selectedProject ? <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} /> : null}
        </AnimatePresence>
      </Container>
    </section>
  );
}
