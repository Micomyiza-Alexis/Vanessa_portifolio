import { motion } from 'framer-motion';
import { useState } from 'react';
import { FiArrowUpRight, FiMail, FiMessageCircle, FiSend } from 'react-icons/fi';
import Container from '../components/Container';
import SectionHeading from '../components/SectionHeading';
import { contactMethods } from '../data/siteData';
import { fadeUp, staggerContainer, staggerItem } from '../animations/motion';

const contactFields = [
  { name: 'name', label: 'Your name', type: 'text', placeholder: 'Vanessa, let’s talk...' },
  { name: 'email', label: 'Email address', type: 'email', placeholder: 'you@example.com' },
  { name: 'service', label: 'Project type', type: 'text', placeholder: 'Brand identity, packaging, etc.' },
];

export default function ContactSection() {
  const [formState, setFormState] = useState({ name: '', email: '', service: '', message: '' });
  const [status, setStatus] = useState('idle');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormState((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setStatus('sent');
    window.setTimeout(() => setStatus('idle'), 3500);
  };

  return (
    <section className="section-shell pb-28" id="contact">
      <Container>
        <SectionHeading
          eyebrow="Contact"
          title="Let’s build something elegant and memorable."
          description="Reach out for brand identity, social content, packaging, or a visual refresh that needs a sharper premium edge."
          align="center"
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="space-y-5"
          >
            {contactMethods.map((method) => {
              const Icon = method.icon;
              return (
                <motion.a
                  key={method.label}
                  variants={staggerItem}
                  href={method.href}
                  target={method.href.startsWith('http') ? '_blank' : undefined}
                  rel={method.href.startsWith('http') ? 'noreferrer' : undefined}
                  className="glass-card group flex items-center justify-between rounded-[1.6rem] px-5 py-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:bg-white/[0.06]"
                >
                  <div className="flex items-center gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05] text-accent transition-transform duration-300 group-hover:scale-105">
                      <Icon />
                    </span>
                    <div>
                      <p className="text-sm uppercase tracking-[0.22em] text-soft">{method.label}</p>
                      <p className="mt-1 text-base font-medium text-white">{method.value}</p>
                    </div>
                  </div>
                  <FiArrowUpRight className="text-xl text-soft transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white" />
                </motion.a>
              );
            })}

            <div className="glass-card rounded-[1.75rem] p-6">
              <div className="flex items-center gap-3 text-white">
                <FiMessageCircle className="text-accent" />
                <p className="text-sm font-semibold uppercase tracking-[0.24em]">Quick note</p>
              </div>
              <p className="mt-4 text-sm leading-7 text-soft">
                Prefer a fast response? Send a concise brief with your goals, timeline, and references, and Vanessa can reply with a proposed direction.
              </p>
              <a href="mailto:vanessa@studioatlas.com" className="btn-secondary mt-5 w-fit">
                <FiMail /> Email directly
              </a>
            </div>
          </motion.div>

          <motion.form
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            onSubmit={handleSubmit}
            className="glass-card rounded-[2rem] p-6 sm:p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              {contactFields.map((field) => (
                <label key={field.name} className={field.name === 'service' ? 'sm:col-span-2' : ''}>
                  <span className="mb-2 block text-xs uppercase tracking-[0.22em] text-soft">{field.label}</span>
                  <input
                    name={field.name}
                    type={field.type}
                    placeholder={field.placeholder}
                    value={formState[field.name]}
                    onChange={handleChange}
                    className="input-field"
                    required
                  />
                </label>
              ))}
              <label className="sm:col-span-2">
                <span className="mb-2 block text-xs uppercase tracking-[0.22em] text-soft">Project details</span>
                <textarea
                  name="message"
                  rows="6"
                  placeholder="Tell me about the brand, deliverables, audience, and timeline."
                  value={formState.message}
                  onChange={handleChange}
                  className="input-field resize-none"
                  required
                />
              </label>
            </div>

            <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-soft">
                {status === 'sent' ? 'Message prepared. Connect this form to your backend when ready.' : 'Usually replies within 24 hours.'}
              </p>
              <button type="submit" className="btn-primary">
                <FiSend /> Send inquiry
              </button>
            </div>
          </motion.form>
        </div>
      </Container>
    </section>
  );
}
