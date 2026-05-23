import { motion } from 'framer-motion';
import Container from '../components/Container';
import { footerLinks, socialLinks } from '../data/siteData';

export default function Footer() {
  return (
    <footer className="border-t border-white/8 bg-black/20 pb-8 pt-10">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className="font-heading text-2xl font-black uppercase tracking-[0.18em] text-white">Vanessa</p>
            <p className="mt-3 max-w-xl text-sm leading-7 text-soft">
              A premium graphic designer portfolio focused on brand systems, elegant visuals, and refined digital experiences.
            </p>
          </motion.div>

          <div className="flex flex-wrap items-center gap-3">
            {footerLinks.map((link) => (
              <a key={link.label} href={link.href} className="chip px-4 py-2 text-[11px] tracking-[0.18em] text-white/80">
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-6 border-t border-white/8 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs uppercase tracking-[0.24em] text-soft">© 2026 Vanessa. All rights reserved.</p>
          <div className="flex items-center gap-3">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="icon-btn"
                  aria-label={social.label}
                >
                  <Icon size={16} />
                </a>
              );
            })}
          </div>
        </div>
      </Container>
    </footer>
  );
}
