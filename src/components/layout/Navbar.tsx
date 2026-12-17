import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { developer, navLinks } from '../../data/portfolio';
import { cn } from '../../hooks/utils';
import type { ResumeStatus } from '../../hooks/useResumeDownload';
import { Button } from '../ui/Button';

interface NavbarProps {
  onDownloadResume: () => void;
  resumeStatus: ResumeStatus;
}

export const Navbar = ({ onDownloadResume, resumeStatus }: NavbarProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ['home', ...navLinks.map((item) => item.id)];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0 && visible[0].target.id) {
          setActiveId(visible[0].target.id === 'home' ? '' : visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -52% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-obsidian/90 backdrop-blur-md border-b border-hairline py-3.5 shadow-[0_10px_30px_rgba(3,6,14,0.55)]'
          : 'bg-gradient-to-b from-obsidian/85 to-transparent py-5'
      )}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
        <a
          href="#home"
          className="group inline-flex items-center shrink-0"
          aria-label="Janakeesh Hegde — Back to top"
        >
          <span className="font-serif text-xl sm:text-[1.4rem] font-semibold tracking-[0.03em] text-platinum group-hover:text-electric transition-colors whitespace-nowrap">
            {developer.name}
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'relative px-2.5 xl:px-3 py-1.5 text-xs xl:text-[13px] font-medium tracking-wide transition-colors whitespace-nowrap',
                  isActive
                    ? 'text-electric'
                    : 'text-silver hover:text-platinum'
                )}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="absolute left-2.5 right-2.5 -bottom-0.5 h-px bg-electric"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center shrink-0">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onDownloadResume}
            disabled={resumeStatus === 'checking'}
            className="gap-2"
          >
            <Download size={14} className="text-electric" aria-hidden="true" />
            <span>{resumeStatus === 'checking' ? 'Checking...' : 'Resume'}</span>
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="lg:hidden p-2.5 rounded-full border border-hairline bg-surface text-platinum hover:border-electric/55 transition-colors cursor-pointer"
        >
          {isMobileMenuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden absolute top-full left-0 right-0 bg-navy/98 backdrop-blur-xl border-b border-hairline px-6 py-6 shadow-2xl"
          >
            <nav aria-label="Mobile Primary" className="flex flex-col space-y-1">
              {navLinks.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={cn(
                      'flex items-center justify-between py-3 px-3 rounded-xl text-base font-medium transition-colors',
                      isActive
                        ? 'bg-surface text-electric border border-electric/30'
                        : 'text-silver hover:text-platinum hover:bg-white/[0.03]'
                    )}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-ice" aria-hidden="true" />
                    )}
                  </a>
                );
              })}
            </nav>
            <div className="pt-5 mt-4 border-t border-hairline">
              <Button
                type="button"
                variant="primary"
                size="md"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onDownloadResume();
                }}
                disabled={resumeStatus === 'checking'}
                className="w-full gap-2"
              >
                <Download size={16} aria-hidden="true" />
                <span>Resume</span>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
