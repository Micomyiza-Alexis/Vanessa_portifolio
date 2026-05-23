import { AnimatePresence, motion } from 'framer-motion';
import { FiArrowUpRight, FiX } from 'react-icons/fi';

export default function ProjectModal({ project, onClose }) {
  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 px-4 py-8 backdrop-blur-xl"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 30 }}
            transition={{ duration: 0.35 }}
            className="relative w-full max-w-4xl overflow-hidden rounded-[32px] border border-white/10 bg-[#121212] shadow-glow"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="icon-btn absolute right-4 top-4 z-10 bg-black/30"
            >
              <FiX size={18} />
            </button>

            <div className="grid gap-0 lg:grid-cols-[1.08fr_0.92fr]">
              <div className="relative min-h-[260px] lg:min-h-full">
                <img src={project.image} alt={project.title} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
              </div>

              <div className="space-y-6 p-6 sm:p-8 lg:p-10">
                <div className="space-y-3">
                  <span className="chip">{project.category}</span>
                  <h3 className="font-heading text-3xl font-black uppercase tracking-[0.08em] text-white">
                    {project.title}
                  </h3>
                  <p className="text-sm leading-7 text-soft">{project.description}</p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-4">
                    <p className="text-xs uppercase tracking-[0.22em] text-soft">Deliverables</p>
                    <p className="mt-2 text-sm text-white">Premium social, print, and campaign-ready design assets.</p>
                  </div>
                  <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-4">
                    <p className="text-xs uppercase tracking-[0.22em] text-soft">Tools Used</p>
                    <p className="mt-2 text-sm text-white">{project.tools.join(' • ')}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  {project.tools.map((tool) => (
                    <span key={tool} className="chip">
                      {tool}
                    </span>
                  ))}
                </div>

                <a href="#contact" onClick={onClose} className="btn-primary w-fit">
                  Start a Similar Project <FiArrowUpRight />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
