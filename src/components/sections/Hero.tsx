import { lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Download, Github, Linkedin, MapPin } from 'lucide-react';
import profileImg from '../../assets/janakeesh.jpg';
import { developer } from '../../data/portfolio';
import type { ResumeStatus } from '../../hooks/useResumeDownload';
import { Button } from '../ui/Button';

const Scene = lazy(() =>
  import('../ui/Scene').then((mod) => ({ default: mod.Scene }))
);

interface HeroProps {
  onDownloadResume: () => void;
  resumeStatus: ResumeStatus;
}

export const Hero = ({ onDownloadResume, resumeStatus }: HeroProps) => {
  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative min-h-[100svh] xl:min-h-[min(100svh,960px)] flex flex-col justify-between pt-24 pb-10 sm:pt-28 sm:pb-12 overflow-hidden bg-obsidian border-b border-hairline"
    >
      {/* Subtle 3D Architectural Background */}
      <Suspense fallback={null}>
        <Scene />
      </Suspense>

      {/* Sophisticated Midnight Navy & Blue Ambient Atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_15%_15%,rgba(27,38,56,0.68)_0%,rgba(8,11,18,0.92)_68%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 w-[620px] h-[620px] rounded-full bg-[radial-gradient(circle,rgba(102,140,255,0.11)_0%,transparent_65%)]"
      />

      <div className="max-w-7xl mx-auto w-full px-5 sm:px-8 relative z-10 flex-1 flex flex-col justify-center">
        {/* Top Editorial Metadata Bar */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-7 border-b border-hairline"
        >
          <div className="flex items-center gap-2 text-[11px] sm:text-xs font-mono uppercase tracking-[0.14em] sm:tracking-[0.2em] text-silver">
            <MapPin size={13} className="text-electric shrink-0" aria-hidden="true" />
            <span>{developer.location}</span>
          </div>
          <div className="flex items-center gap-2 text-[11px] sm:text-xs font-mono uppercase tracking-[0.12em] sm:tracking-[0.18em] text-silver">
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-ice opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-ice" />
            </span>
            <span>{developer.specialization}</span>
          </div>
        </motion.div>

        {/* Main 12-Column Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Typography Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 min-w-0 space-y-6"
          >
            {/* Identity & Specialization Block */}
            <div className="space-y-2.5">
              <div className="space-y-1">
                <p className="text-xs sm:text-sm font-mono uppercase tracking-[0.2em] sm:tracking-[0.28em] text-platinum">
                  {developer.displayName}
                </p>
                <p className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.18em] sm:tracking-[0.24em] text-electric">
                  {developer.role.toUpperCase()}
                </p>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-0.5 text-[11px] font-mono uppercase tracking-[0.16em] text-ice">
                  <span>{developer.specializationLines[0]}</span>
                  <span aria-hidden="true" className="text-muted">
                    /
                  </span>
                  <span>{developer.specializationLines[1]}</span>
                </div>
              </div>

              <h1
                id="hero-heading"
                className="font-serif text-[2.25rem] sm:text-5xl md:text-6xl xl:text-[4.15rem] font-medium tracking-tight text-platinum leading-[1.07] pt-1"
              >
                {developer.headline}{' '}
                <span className="block italic text-platinum-soft mt-1">
                  {developer.headlineSecondary}
                </span>
              </h1>
            </div>

            <p className="text-base sm:text-lg text-silver max-w-2xl leading-relaxed font-light">
              {developer.heroIntro}
            </p>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Button
                type="button"
                variant="primary"
                size="lg"
                onClick={() => scrollToSection('projects')}
                className="gap-2 group"
              >
                <span>Explore My Work</span>
                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Button>

              <Button
                type="button"
                variant="secondary"
                size="lg"
                onClick={onDownloadResume}
                disabled={resumeStatus === 'checking'}
                className="gap-2"
              >
                <Download size={16} className="text-electric" aria-hidden="true" />
                <span>
                  {resumeStatus === 'checking' ? 'Preparing PDF...' : 'Download Resume'}
                </span>
              </Button>

              <Button
                type="button"
                variant="ghost"
                size="lg"
                onClick={() => scrollToSection('contact')}
                className="text-platinum hover:text-electric border border-hairline hover:border-electric/45"
              >
                Get In Touch
              </Button>
            </div>

            {/* Verified Editorial Anchors */}
            <div className="pt-6 border-t border-hairline grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-muted">
                  Production Delivery
                </p>
                <p className="text-sm font-medium text-platinum mt-1">
                  Six Live Client Websites
                </p>
              </div>
              <div>
                <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-muted">
                  Core Architecture
                </p>
                <p className="text-sm font-medium text-platinum mt-1">
                  MERN Stack &amp; Python
                </p>
              </div>
              <div>
                <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-muted">
                  Industry Experience
                </p>
                <p className="text-sm font-medium text-platinum mt-1">
                  Soukhya Tech Internship
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-sm lg:max-w-md">
              {/* Architectural Corner Accents */}
              <span
                aria-hidden="true"
                className="absolute -top-2.5 -left-2.5 w-6 h-6 border-t border-l border-electric/65"
              />
              <span
                aria-hidden="true"
                className="absolute -bottom-2.5 -right-2.5 w-6 h-6 border-b border-r border-electric/65"
              />

              <div className="luxury-surface rounded-2xl p-3">
                <div className="relative overflow-hidden rounded-xl aspect-[4/4.6] bg-obsidian border border-hairline">
                  <img
                    src={profileImg}
                    alt="Portrait of Janakeesh Hegde, Software Engineer"
                    className="w-full h-full object-cover object-top"
                    loading="eager"
                    fetchPriority="high"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-transparent opacity-85"
                  />

                  <div className="absolute bottom-0 inset-x-0 p-5 flex items-end justify-between gap-3">
                    <div>
                      <p className="font-serif text-xl font-medium text-platinum">
                        {developer.name}
                      </p>
                      <p className="text-xs font-mono text-ice mt-0.5">
                        {developer.role}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <a
                        href={developer.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Janakeesh Hegde on GitHub"
                        title="GitHub — github.com/JanakeeshHegde"
                        className="p-2 rounded-full bg-obsidian/85 border border-hairline text-silver hover:border-electric hover:text-electric transition-colors"
                      >
                        <Github size={16} aria-hidden="true" />
                      </a>
                      <a
                        href={developer.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Janakeesh Hegde on LinkedIn"
                        title="LinkedIn — linkedin.com/in/janakeesh-hegde"
                        className="p-2 rounded-full bg-obsidian/85 border border-hairline text-silver hover:border-electric hover:text-electric transition-colors"
                      >
                        <Linkedin size={16} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Tagline & Scroll Cue */}
      <div className="max-w-7xl mx-auto w-full px-5 sm:px-8 relative z-10 pt-8 hidden sm:flex items-center justify-between gap-4 text-xs font-mono text-muted">
        <span className="tracking-wide text-silver">{developer.tagline}</span>
        <a
          href="#about"
          className="inline-flex items-center gap-2 uppercase tracking-[0.2em] text-silver hover:text-electric transition-colors shrink-0"
        >
          <span>Scroll to explore</span>
          <ArrowDown size={14} className="text-electric" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
};
