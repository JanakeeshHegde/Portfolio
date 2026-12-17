import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { CheckCircle2, FileWarning, Mail, X } from 'lucide-react';
import { Navbar } from './components/layout/Navbar';
import { About } from './components/sections/About';
import { ClientWork } from './components/sections/ClientWork';
import { Contact } from './components/sections/Contact';
import { Education } from './components/sections/Education';
import { Experience } from './components/sections/Experience';
import { Hero } from './components/sections/Hero';
import { Projects } from './components/sections/Projects';
import { Skills } from './components/sections/Skills';
import { developer, navLinks, RESUME_FILENAME } from './data/portfolio';
import { useResumeDownload } from './hooks/useResumeDownload';

export function App() {
  const { status: resumeStatus, triggerDownload, dismissNotice } = useResumeDownload();

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip bg-obsidian text-platinum">
        {/* Skip to Main Content */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-full focus:bg-electric focus:text-obsidian focus:font-semibold focus:text-sm"
        >
          Skip to main content
        </a>

        <Navbar onDownloadResume={triggerDownload} resumeStatus={resumeStatus} />

        <main id="main-content">
          <Hero onDownloadResume={triggerDownload} resumeStatus={resumeStatus} />
          <About />
          <Experience />
          <Skills />
          <Projects />
          <ClientWork />
          <Education />
          <Contact />
        </main>

        <footer className="border-t border-hairline bg-obsidian-deep py-12 px-5 sm:px-8">
          <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="space-y-1.5">
              <p className="font-serif text-2xl font-medium tracking-wide text-platinum">
                {developer.name}
              </p>
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-electric">
                {developer.role}
              </p>
              <p className="text-xs font-mono text-silver">
                {developer.specialization}
              </p>
            </div>

            <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  className="text-xs font-mono uppercase tracking-[0.16em] text-silver hover:text-electric transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
              <div className="flex items-center gap-2.5">
                {developer.socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target={social.name === 'Email' ? undefined : '_blank'}
                    rel={social.name === 'Email' ? undefined : 'noopener noreferrer'}
                    aria-label={`${social.name} (${social.label})`}
                    title={`${social.name} — ${social.label}`}
                    className="p-2.5 rounded-full bg-surface border border-hairline text-silver hover:border-electric/60 hover:text-ice hover:-translate-y-0.5 transition-all duration-300"
                  >
                    <social.icon size={16} aria-hidden="true" />
                  </a>
                ))}
              </div>

              <p className="text-xs font-mono text-muted">
                © {new Date().getFullYear()} {developer.name}
              </p>
            </div>
          </div>
        </footer>

        {/* Resume Status Toast */}
        <AnimatePresence>
          {(resumeStatus === 'downloaded' || resumeStatus === 'unavailable') && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              role="status"
              aria-live="polite"
              className="fixed bottom-5 right-5 z-[80] max-w-sm luxury-surface rounded-2xl p-4 shadow-2xl border-electric/40"
            >
              <div className="flex items-start gap-3">
                {resumeStatus === 'downloaded' ? (
                  <CheckCircle2
                    size={18}
                    className="text-ice mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                ) : (
                  <FileWarning
                    size={18}
                    className="text-electric mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                )}

                <div className="flex-1 space-y-2 text-xs leading-relaxed">
                  {resumeStatus === 'downloaded' ? (
                    <p className="text-platinum">
                      Downloading <span className="text-ice">{RESUME_FILENAME}</span>.
                    </p>
                  ) : (
                    <>
                      <p className="text-platinum font-medium">
                        Resume PDF is not uploaded yet
                      </p>
                      <p className="text-silver">
                        Place the supplied PDF at{' '}
                        <code className="text-ice">public/{RESUME_FILENAME}</code>, or
                        request a copy directly.
                      </p>
                      <a
                        href={`mailto:${developer.email}?subject=${encodeURIComponent(
                          'Resume Request — Janakeesh Hegde'
                        )}`}
                        className="inline-flex items-center gap-1.5 text-electric hover:text-ice font-mono uppercase tracking-wider"
                      >
                        <Mail size={13} aria-hidden="true" />
                        <span>Request via Email</span>
                      </a>
                    </>
                  )}
                </div>

                <button
                  type="button"
                  onClick={dismissNotice}
                  aria-label="Dismiss notification"
                  className="text-silver hover:text-platinum cursor-pointer"
                >
                  <X size={15} aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

export default App;
