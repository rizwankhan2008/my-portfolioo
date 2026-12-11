import { motion } from 'motion/react';
import { PORTFOLIO_DATA } from '../data/portfolio';

export function About() {
  const { about } = PORTFOLIO_DATA;

  return (
    <section id="about" className="border-b border-white/[0.08] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 gap-12 lg:grid-cols-12"
        >
          {/* Left Column: Section Title & Lead */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-medium text-blue-400">01. About Me</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Curiosity for intelligence, discipline in engineering.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-300">{about.lead}</p>
          </div>

          {/* Right Column: Narrative & Pillars separated by hairlines */}
          <div className="lg:col-span-7">
            <div className="space-y-5 text-base leading-relaxed text-slate-300">
              {about.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 border-t border-white/[0.08] pt-8 sm:grid-cols-3">
              {about.pillars.map((pillar) => (
                <div key={pillar.title}>
                  <h3 className="font-display text-sm font-semibold text-white">{pillar.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{pillar.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
