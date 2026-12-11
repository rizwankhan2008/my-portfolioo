import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Check, ExternalLink, FolderGit2, Layers, X } from 'lucide-react';
import { PORTFOLIO_DATA, type ProjectItem } from '../data/portfolio';

interface ProjectsProps {
  onPlaceholderAction: (message: string) => void;
}

export function Projects({ onPlaceholderAction }: ProjectsProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleProjectLink = (
    e: React.MouseEvent,
    project: ProjectItem,
    type: 'GitHub' | 'Live Demo'
  ) => {
    e.stopPropagation();
    if (project.isPlaceholderLinks) {
      e.preventDefault();
      onPlaceholderAction(
        `${project.title}: Add your real ${type} link in src/data/portfolio.ts and set isPlaceholderLinks to false.`
      );
    }
  };

  return (
    <section id="projects" className="border-b border-white/[0.08] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium text-blue-400">03. Selected Projects</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Concepts engineered for real-world utility.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-400">
            Preview concepts showcasing system design and user experience. Screenshot previews and
            repository links are structured for easy replacement.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {PORTFOLIO_DATA.projects.map((project, idx) => {
            const hasFailed = Boolean(failedImages[project.id]);
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => setSelectedProject(project)}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0A0F19] transition-colors duration-200 hover:border-blue-500/40"
              >
                {/* Project Screenshot Container */}
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-white/[0.08] bg-[#070B12]">
                  {!hasFailed ? (
                    <img
                      src={project.image}
                      alt={`${project.title} preview screenshot`}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#0F172A] to-[#05070B] p-6 text-center">
                      <Layers className="h-8 w-8 text-blue-400" />
                      <p className="font-display text-base font-semibold text-white">
                        {project.title}
                      </p>
                      <p className="text-xs text-slate-400">{project.imagePlaceholderNote}</p>
                    </div>
                  )}

                  {/* Subtle Contrast Scrim & Placeholder Label */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-[#05070B]/95 via-[#05070B]/60 to-transparent px-5 pt-12 pb-3.5">
                    <span className="font-mono text-xs text-slate-300">
                      {project.index}. {project.category}
                    </span>
                    <span className="text-xs text-slate-400">Preview Placeholder</span>
                  </div>
                </div>

                {/* Project Content */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-display text-xl font-bold tracking-tight text-white transition-colors group-hover:text-blue-300">
                        {project.title}
                      </h3>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedProject(project);
                        }}
                        aria-label={`Inspect ${project.title}`}
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 text-slate-300 transition-colors hover:border-blue-500/40 hover:text-white"
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </button>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {project.description}
                    </p>

                    {/* Key Features */}
                    {project.features && project.features.length > 0 && (
                      <div className="mt-5 border-t border-white/[0.06] pt-4">
                        <p className="text-xs font-medium text-slate-400">Key Features</p>
                        <ul className="mt-2.5 grid grid-cols-1 gap-x-4 gap-y-1.5 sm:grid-cols-2">
                          {project.features.map((feature) => (
                            <li
                              key={feature}
                              className="flex items-start gap-2 text-xs leading-relaxed text-slate-300"
                            >
                              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-400" />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {/* Footer Metadata & Action Buttons */}
                  <div className="mt-6 border-t border-white/[0.06] pt-5">
                    {/* Zero-pill technology metadata */}
                    <p className="font-mono text-xs text-slate-400">
                      {project.technologies.join(' · ')}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => handleProjectLink(e, project, 'GitHub')}
                        className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/12 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-white/25 hover:bg-white/[0.08] hover:text-white whitespace-nowrap shrink-0"
                      >
                        <FolderGit2 className="h-3.5 w-3.5 text-slate-300" />
                        <span>GitHub</span>
                      </a>

                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => handleProjectLink(e, project, 'Live Demo')}
                        className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-500 whitespace-nowrap shrink-0"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>Live Demo</span>
                      </a>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedProject(project);
                        }}
                        className="ml-auto text-xs font-medium text-slate-400 transition-colors hover:text-white whitespace-nowrap shrink-0"
                      >
                        View Overview
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Interactive Project Lightbox / Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 12 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0A0F19] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#05070B]/80 text-slate-200 backdrop-blur-md transition-colors hover:bg-white/15 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="aspect-[16/10] w-full overflow-hidden border-b border-white/[0.08] bg-[#070B12]">
                {!failedImages[selectedProject.id] ? (
                  <img
                    src={selectedProject.image}
                    alt={`${selectedProject.title} enlarged preview`}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-8 text-center">
                    <Layers className="h-10 w-10 text-blue-400" />
                    <p className="text-sm text-slate-300">{selectedProject.imagePlaceholderNote}</p>
                  </div>
                )}
              </div>

              <div className="p-6 sm:p-8">
                <p className="font-mono text-xs text-blue-400">
                  {selectedProject.index}. {selectedProject.category} · {selectedProject.subtitle}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-2 font-display text-2xl font-bold text-white"
                >
                  {selectedProject.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {selectedProject.description}
                </p>

                {selectedProject.features && (
                  <div className="mt-6 border-t border-white/[0.08] pt-5">
                    <h4 className="text-xs font-semibold tracking-wide text-slate-400">
                      Core Capabilities &amp; Scope
                    </h4>
                    <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {selectedProject.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-200">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="mt-6 border-t border-white/[0.08] pt-5">
                  <p className="text-xs font-medium text-slate-400">Technologies (Editable)</p>
                  <p className="mt-1.5 font-mono text-xs text-slate-200">
                    {selectedProject.technologies.join(' · ')}
                  </p>
                  <p className="mt-2 text-xs text-slate-500">
                    {selectedProject.imagePlaceholderNote}
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => handleProjectLink(e, selectedProject, 'GitHub')}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/15 bg-white/[0.05] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-white/[0.1]"
                  >
                    <FolderGit2 className="h-4 w-4" />
                    <span>View on GitHub</span>
                  </a>
                  <a
                    href={selectedProject.liveDemoUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => handleProjectLink(e, selectedProject, 'Live Demo')}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-blue-500"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Open Live Demo</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
