import { motion } from 'motion/react';
import {
  Braces,
  Code2,
  Cpu,
  GitBranch,
  Globe,
  Layout,
  Lightbulb,
  Terminal,
} from 'lucide-react';
import { PORTFOLIO_DATA, type SkillItem } from '../data/portfolio';

function SkillIcon({ name }: { name: SkillItem['iconName'] }) {
  const iconClass = 'h-4 w-4 text-blue-400';
  switch (name) {
    case 'python':
      return <Terminal className={iconClass} />;
    case 'c':
      return <Cpu className={iconClass} />;
    case 'html':
      return <Code2 className={iconClass} />;
    case 'css':
      return <Layout className={iconClass} />;
    case 'javascript':
      return <Braces className={iconClass} />;
    case 'uiux':
      return <Globe className={iconClass} />;
    case 'problem':
      return <Lightbulb className={iconClass} />;
    case 'git':
      return <GitBranch className={iconClass} />;
  }
}

export function Skills() {
  return (
    <section id="skills" className="border-b border-white/[0.08] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs font-medium text-blue-400">02. Technical Skills</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Foundations I am building and applying every day.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-400">
            Core programming languages, web technologies, and engineering practices I actively study
            and use in coursework and personal concepts.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PORTFOLIO_DATA.skills.map((category, catIdx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: catIdx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0A0F19] p-6"
            >
              <div>
                <h3 className="font-display text-lg font-semibold text-white">{category.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{category.summary}</p>

                <div className="mt-7 space-y-5">
                  {category.items.map((skill, idx) => (
                    <div key={skill.name}>
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03]">
                            <SkillIcon name={skill.iconName} />
                          </span>
                          <span className="text-sm font-medium text-slate-100">{skill.name}</span>
                        </div>
                        <span className="text-xs text-slate-400">{skill.stage}</span>
                      </div>

                      {/* Subtle animated indicator using scaleX (compositor-only, non-exaggerated) */}
                      <div
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]"
                      >
                        <motion.div
                          initial={{ scaleX: 0 }}
                          whileInView={{ scaleX: skill.level / 100 }}
                          viewport={{ once: true, amount: 0.3 }}
                          transition={{
                            duration: 0.65,
                            delay: 0.1 + idx * 0.06,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="h-full w-full origin-left rounded-full bg-gradient-to-r from-blue-600 to-indigo-400"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
