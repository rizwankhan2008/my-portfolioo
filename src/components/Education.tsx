import { motion } from 'motion/react';
import { GraduationCap, MapPin } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

export function Education() {
  return (
    <section id="education" className="border-b border-white/[0.08] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Column: Header */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="font-mono text-xs font-medium text-blue-400">04. Education</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Academic path &amp; focus.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-400">
              Building a rigorous foundation in Artificial Intelligence, Machine Learning, and
              software engineering principles.
            </p>
          </motion.div>

          {/* Right Column: Clean Timeline */}
          <div className="lg:col-span-7">
            <div className="relative pl-8">
              {/* Hairline vertical timeline track */}
              <div
                aria-hidden="true"
                className="absolute top-2 bottom-2 left-[7px] w-px bg-white/[0.12]"
              />

              {PORTFOLIO_DATA.education.map((edu, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="relative"
                >
                  {/* Timeline Node */}
                  <div
                    aria-hidden="true"
                    className="absolute top-1.5 -left-8 flex h-4 w-4 items-center justify-center rounded-full border border-blue-500 bg-[#05070B]"
                  >
                    <div className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                  </div>

                  <div className="rounded-2xl border border-white/[0.08] bg-[#0A0F19] p-6 sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                      <span className="font-mono text-blue-400">{edu.status}</span>
                      <span className="font-mono tabular-nums">{edu.period}</span>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-bold text-white sm:text-2xl">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-slate-300">{edu.branch}</p>

                    <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-400">
                      <span className="inline-flex items-center gap-1.5 text-slate-200">
                        <GraduationCap className="h-4 w-4 text-blue-400" />
                        {edu.institution}
                      </span>
                      <span aria-hidden="true" className="text-slate-600">
                        ·
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-slate-400" />
                        {edu.location}
                      </span>
                    </div>

                    <ul className="mt-6 space-y-2.5 border-t border-white/[0.08] pt-5">
                      {edu.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm leading-relaxed text-slate-300"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-blue-400"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
