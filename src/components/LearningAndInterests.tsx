import { motion } from 'motion/react';
import {
  BookOpen,
  Brain,
  Code,
  Compass,
  Cpu,
  Database,
  Layers,
  Plane,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

const LEARNING_ICONS = [Brain, Cpu, Code, Database, Layers, Wrench];
const INTEREST_ICONS = [Cpu, Plane, Sparkles, Compass, BookOpen];

export function LearningAndInterests() {
  return (
    <>
      {/* SECTION 6: WHAT I'M LEARNING */}
      <section id="learning" className="border-b border-white/[0.08] py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <p className="font-mono text-xs font-medium text-blue-400">05. What I&apos;m Learning</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Current areas of study &amp; exploration.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-400">
              Subjects and engineering disciplines I am actively studying to grow as an AI/ML
              student and software developer.
            </p>
          </motion.div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PORTFOLIO_DATA.learning.map((item, idx) => {
              const Icon = LEARNING_ICONS[idx % LEARNING_ICONS.length];
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                  className="rounded-xl border border-white/[0.08] bg-[#0A0F19] p-6 transition-colors duration-150 hover:border-white/20"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-blue-500/20 bg-blue-500/10 text-blue-400">
                      <Icon className="h-4 w-4" />
                    </span>
                    <h3 className="font-display text-base font-semibold text-white">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">{item.note}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 7: INTERESTS */}
      <section id="interests" className="border-b border-white/[0.08] py-20 md:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-4"
            >
              <p className="font-mono text-xs font-medium text-blue-400">06. Interests</p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white">
                Beyond the syllabus.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-400">
                What keeps me curious, creative, and motivated when building or exploring outside
                classroom lectures.
              </p>
            </motion.div>

            <div className="lg:col-span-8">
              <div className="divide-y divide-white/[0.08] border-t border-b border-white/[0.08]">
                {PORTFOLIO_DATA.interests.map((interest, idx) => {
                  const Icon = INTEREST_ICONS[idx % INTEREST_ICONS.length];
                  return (
                    <motion.div
                      key={interest.title}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.35, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                      className="flex flex-col gap-2 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="h-4 w-4 shrink-0 text-blue-400" />
                        <h3 className="font-display text-base font-semibold text-white">
                          {interest.title}
                        </h3>
                      </div>
                      <p className="text-sm text-slate-400 sm:max-w-md sm:text-right">
                        {interest.description}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
