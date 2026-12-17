import { motion } from 'framer-motion';
import { BookOpen, GraduationCap } from 'lucide-react';
import { educationTimeline } from '../../data/portfolio';
import { SectionHeading } from '../ui/SectionHeading';

export const Education = () => {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="section-shell bg-obsidian border-b border-hairline"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          index="06"
          eyebrow="Academic Timeline"
          title="Education"
          headingId="education-heading"
          subtitle="Formal academic progression in computer science and information science engineering."
        />

        <div className="relative pl-6 sm:pl-10 space-y-6 before:content-[''] before:absolute before:left-[7px] sm:before:left-[15px] before:top-3 before:bottom-3 before:w-px before:bg-gradient-to-b before:from-ice/70 before:via-electric/45 before:to-hairline">
          {educationTimeline.map((item, idx) => {
            const isCurrent = idx === 0;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                className="relative"
              >
                {/* Timeline Marker */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-6 sm:-left-10 top-7 w-3.5 h-3.5 rounded-full border-2 ${
                    isCurrent
                      ? 'bg-ice border-obsidian ring-4 ring-ice/20'
                      : 'bg-obsidian border-electric'
                  }`}
                />

                <div className="luxury-surface luxury-surface-hover rounded-2xl p-6 sm:p-8">
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.18em] text-electric">
                          <GraduationCap size={14} aria-hidden="true" />
                          <span>{item.level}</span>
                        </span>
                        {isCurrent && (
                          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono uppercase tracking-wider bg-ice/10 border border-ice/35 text-ice">
                            In Progress
                          </span>
                        )}
                      </div>

                      <h3 className="font-serif text-2xl sm:text-3xl font-medium text-platinum">
                        {item.degree}
                      </h3>

                      <p className="text-sm sm:text-base text-silver">
                        {item.institution}
                      </p>
                    </div>

                    <div className="shrink-0">
                      <span className="inline-block px-3.5 py-1.5 rounded-full text-xs font-mono bg-navy border border-hairline text-silver">
                        {item.period}
                      </span>
                    </div>
                  </div>

                  {item.coursework && item.coursework.length > 0 && (
                    <div className="mt-5 pt-5 border-t border-hairline flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.16em] text-muted mr-1">
                        <BookOpen size={13} className="text-electric" aria-hidden="true" />
                        <span>Relevant Coursework:</span>
                      </span>
                      {item.coursework.map((course) => (
                        <span
                          key={course}
                          className="px-3 py-1 rounded-full text-xs font-mono bg-navy border border-hairline text-platinum/90"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
