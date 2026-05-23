import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
import Container from './Container';
import { navLinks } from '../data/siteData';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('home');
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 24);

      const sectionIds = navLinks.map((link) => link.href.replace('#', ''));
      const currentSection = sectionIds.find((id) => {
        const element = document.getElementById(id);
        if (!element) {
          return false;
        }

        const { top, bottom } = element.getBoundingClientRect();
        return top <= window.innerHeight * 0.45 && bottom >= window.innerHeight * 0.25;
      });

      if (currentSection) {
        setActiveLink(currentSection);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <Container className="pt-4">
        <div
          className={`flex items-center justify-between rounded-full border px-4 py-3 backdrop-blur-xl transition-all duration-300 sm:px-6 ${
            hasScrolled ? 'border-white/10 bg-matte/80 shadow-glow' : 'border-white/5 bg-matte/50'
          }`}
        >
          <a href="#home" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-accent/40 bg-accent/10 text-sm font-bold text-white">
              V
            </div>
            <div>
              <p className="font-heading text-sm font-black uppercase tracking-[0.28em] text-white">Vanessa</p>
              <p className="text-[10px] uppercase tracking-[0.28em] text-soft">Graphic Designer</p>
            </div>
          </a>

          <nav className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const isActive = activeLink === link.href.replace('#', '');
              return (
                <a
                  key={link.label}
                  href={link.href}
                  className={`rounded-full px-4 py-2 text-sm transition-all duration-300 ${
                    isActive ? 'bg-white/10 text-white' : 'text-soft hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a href="#contact" className="btn-primary px-5 py-2.5 text-sm">
              Hire Me
            </a>
          </div>

          <button
            type="button"
            aria-label="Toggle menu"
            className="icon-btn lg:hidden"
            onClick={() => setIsOpen((value) => !value)}
          >
            {isOpen ? <FiX size={18} /> : <FiMenu size={18} />}
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-matte/95 px-6 pt-28 backdrop-blur-2xl lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-4">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="rounded-3xl border border-white/10 bg-white/[0.04] px-5 py-4 text-lg font-medium text-white"
                >
                  {link.label}
                </motion.a>
              ))}
              <a href="#contact" onClick={() => setIsOpen(false)} className="btn-primary mt-2 w-full">
                Hire Me
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
