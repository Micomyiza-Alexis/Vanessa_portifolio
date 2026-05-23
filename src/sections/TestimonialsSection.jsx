import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { FaQuoteLeft } from 'react-icons/fa6';
import Container from '../components/Container';
import SectionHeading from '../components/SectionHeading';
import { fadeIn, fadeUp, scaleIn, staggerContainer, staggerItem } from '../animations/motion';
import { testimonials } from '../data/siteData';

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % testimonials.length);
    }, 6000);

    return () => window.clearInterval(intervalId);
  }, []);

  const activeTestimonial = testimonials[activeIndex];

  return (
    <section className="section-shell" id="testimonials">
      <Container>
        <SectionHeading
          eyebrow="Testimonials"
          title="Trusted by clients who want their brand to feel elevated."
          description="A few words from founders and creative leads who needed design systems that felt polished, strategic, and ready to grow."
          align="center"
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:items-center">
          <motion.div
            variants={scaleIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="glass-card overflow-hidden rounded-[2rem] p-4 sm:p-5"
          >
            <div className="relative overflow-hidden rounded-[1.6rem] border border-white/10">
              <img
                src={activeTestimonial.image}
                alt={activeTestimonial.name}
                className="h-[420px] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
              <div className="absolute left-5 top-5 rounded-full border border-white/10 bg-black/30 p-3 text-accent backdrop-blur-md">
                <FaQuoteLeft size={18} />
              </div>
              <div className="absolute bottom-5 left-5 right-5 rounded-[1.4rem] border border-white/10 bg-black/45 p-5 backdrop-blur-xl">
                <p className="text-xs uppercase tracking-[0.22em] text-soft">Current review</p>
                <p className="mt-3 text-lg font-semibold text-white">{activeTestimonial.name}</p>
                <p className="mt-1 text-sm text-soft">{activeTestimonial.role}</p>
              </div>
            </div>
          </motion.div>

          <div className="space-y-6">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              className="glass-card rounded-[2rem] p-6 sm:p-8"
            >
              <motion.p variants={staggerItem} className="chip mb-5 w-fit">
                Client feedback
              </motion.p>

              <AnimatePresence mode="wait">
                <motion.blockquote
                  key={activeTestimonial.name}
                  variants={fadeIn}
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                  className="space-y-5"
                >
                  <p className="max-w-3xl text-2xl leading-[1.5] text-white sm:text-3xl">
                    “{activeTestimonial.review}”
                  </p>
                  <div className="flex items-center gap-4">
                    <img
                      src={activeTestimonial.image}
                      alt={activeTestimonial.name}
                      className="h-14 w-14 rounded-full border border-white/10 object-cover"
                    />
                    <div>
                      <p className="text-sm font-semibold text-white">{activeTestimonial.name}</p>
                      <p className="text-sm text-soft">{activeTestimonial.role}</p>
                    </div>
                  </div>
                </motion.blockquote>
              </AnimatePresence>

              <motion.div variants={fadeUp} className="mt-8 flex flex-wrap items-center gap-3">
                {testimonials.map((testimonial, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <button
                      key={testimonial.name}
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      className={`h-2.5 rounded-full transition-all duration-300 ${
                        isActive ? 'w-10 bg-gradient-to-r from-accent to-electric' : 'w-2.5 bg-white/20 hover:bg-white/35'
                      }`}
                      aria-label={`View testimonial from ${testimonial.name}`}
                    />
                  );
                })}
              </motion.div>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              className="grid gap-4 sm:grid-cols-2"
            >
              {testimonials.map((testimonial, index) => (
                <motion.button
                  key={testimonial.name}
                  variants={staggerItem}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`rounded-[1.5rem] border p-4 text-left transition-all duration-300 ${
                    index === activeIndex
                      ? 'border-accent/40 bg-accent/10 shadow-accent'
                      : 'border-white/10 bg-white/[0.04] hover:border-white/20 hover:bg-white/[0.06]'
                  }`}
                >
                  <p className="text-sm font-semibold text-white">{testimonial.name}</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.2em] text-soft">{testimonial.role}</p>
                </motion.button>
              ))}
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}
