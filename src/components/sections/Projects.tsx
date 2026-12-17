import { motion } from 'framer-motion';
import { CheckCircle2, ExternalLink, Github, Layers } from 'lucide-react';
import { featuredCaseStudy } from '../../data/portfolio';
import { SectionHeading } from '../ui/SectionHeading';

export const Projects = () => {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="section-shell bg-obsidian border-b border-hairline relative overflow-hidden"
    >
      {/* Subtle Blue Atmospheric Depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(102,140,255,0.06)_0%,transparent_68%)]"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
        <SectionHeading
          index="04"
          eyebrow="Featured Case Study"
          title="Featured Project"
          headingId="projects-heading"
          subtitle="Full-stack civic reporting and management system architected with MERN, Python, Socket.IO, and intelligent workflow automation."
        />

        {/* Flagship Smarteye Case Study */}
        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6 }}
          className="luxury-surface rounded-3xl overflow-hidden"
        >
          {/* Top Visual + Header */}
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-7 min-w-0 p-4 sm:p-5 bg-navy/70 border-b lg:border-b-0 lg:border-r border-hairline flex flex-col justify-center">
              <div className="luxury-frame rounded-2xl overflow-hidden">
                <div className="px-4 py-2.5 bg-navy border-b border-hairline flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="h-2 w-2 rounded-full bg-ice" aria-hidden="true" />
                    <span className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.16em] text-platinum">
                      Featured Case Study
                    </span>
                  </div>
                  <span className="text-[11px] sm:text-xs font-mono text-silver truncate max-w-full">
                    janakeeshhegde.github.io/SmartEye
                  </span>
                </div>
                <div className="relative aspect-[16/10] overflow-hidden bg-obsidian">
                  <img
                    src={featuredCaseStudy.image}
                    alt="Smarteye AI-Powered Smart Civic Issue Reporting & Management System interface"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 p-7 sm:p-9 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-electric">
                  <Layers size={14} aria-hidden="true" />
                  <span>Full-Stack &amp; AI System</span>
                </div>

                <h3 className="font-serif text-3xl sm:text-4xl font-medium text-platinum leading-tight">
                  {featuredCaseStudy.title}
                </h3>
                <p className="text-sm font-medium text-ice">
                  {featuredCaseStudy.subtitle}
                </p>
                <p className="text-sm sm:text-base text-silver leading-relaxed">
                  {featuredCaseStudy.overview}
                </p>
              </div>

              <div className="space-y-5">
                <div className="flex flex-wrap gap-2">
                  {featuredCaseStudy.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full text-xs font-mono bg-navy border border-hairline text-silver"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={featuredCaseStudy.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-electric text-obsidian text-xs font-semibold uppercase tracking-wider hover:bg-electric-hover transition-colors shadow-[0_10px_28px_rgba(102,140,255,0.22)]"
                  >
                    <span>Live Demo</span>
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                  <a
                    href={featuredCaseStudy.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-navy border border-hairline text-platinum text-xs font-semibold uppercase tracking-wider hover:border-electric/60 hover:text-electric transition-colors"
                  >
                    <Github size={14} aria-hidden="true" />
                    <span>GitHub Repo</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Problem / Solution / Features Architectural Grid */}
          <div className="border-t border-hairline grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-4 p-7 sm:p-8 border-b lg:border-b-0 lg:border-r border-hairline space-y-3">
              <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-electric">
                01 / Problem Statement
              </h4>
              <p className="text-sm text-silver leading-relaxed">
                {featuredCaseStudy.problem}
              </p>
            </div>

            <div className="lg:col-span-4 p-7 sm:p-8 border-b lg:border-b-0 lg:border-r border-hairline space-y-3">
              <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-electric">
                02 / Engineered Solution
              </h4>
              <p className="text-sm text-silver leading-relaxed">
                {featuredCaseStudy.solution}
              </p>
            </div>

            <div className="lg:col-span-4 p-7 sm:p-8 space-y-4">
              <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-ice">
                03 / Core Capabilities
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-2.5">
                {featuredCaseStudy.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 text-xs sm:text-sm text-platinum/95"
                  >
                    <CheckCircle2
                      size={14}
                      className="text-electric mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  );
};
