import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Info, X } from 'lucide-react';
import { Preloader } from './components/Preloader';
import { SpotlightCursor } from './components/SpotlightCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Education } from './components/Education';
import { LearningAndInterests } from './components/LearningAndInterests';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { downloadResume } from './utils/resume';

export default function App() {
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 4500);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const handleDownloadResume = useCallback(async () => {
    const mode = await downloadResume();
    if (mode === 'static') {
      showToast('Downloading your resume PDF.');
    } else {
      showToast(
        'Generated starter resume PDF. Place your custom PDF in public/resume/Rizwan_Khan_Resume.pdf to replace it.'
      );
    }
  }, [showToast]);

  const handleSocialPlaceholder = useCallback(
    (network: string) => {
      showToast(
        `Update your ${network} link in src/data/portfolio.ts and set isPlaceholder to false.`
      );
    },
    [showToast]
  );

  return (
    <div className="relative min-h-screen bg-[#05070B] text-[#F8FAFC]">
      <Preloader />
      <SpotlightCursor />

      <Navbar onDownloadResume={handleDownloadResume} />

      <main className="relative z-10">
        <Hero
          onDownloadResume={handleDownloadResume}
          onSocialPlaceholderClick={handleSocialPlaceholder}
        />
        <About />
        <Skills />
        <Projects onPlaceholderAction={showToast} />
        <Education />
        <LearningAndInterests />
        <Contact onPlaceholderAction={showToast} />
      </main>

      <Footer onPlaceholderAction={showToast} />

      {/* Non-intrusive Toast Notification for Resume & Editable Placeholders */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            role="status"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed right-4 bottom-4 left-4 z-50 mx-auto flex max-w-md items-start gap-3 rounded-xl border border-white/15 bg-[#0C1220]/95 p-4 text-xs leading-relaxed text-slate-200 shadow-2xl backdrop-blur-xl sm:left-auto"
          >
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
            <p className="flex-1">{toastMessage}</p>
            <button
              type="button"
              onClick={() => setToastMessage(null)}
              aria-label="Dismiss notification"
              className="flex h-6 w-6 shrink-0 items-center justify-center rounded text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
