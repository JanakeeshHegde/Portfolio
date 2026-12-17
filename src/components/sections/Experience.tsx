import { motion } from 'framer-motion';
import { Briefcase, Calendar, Check, MapPin } from 'lucide-react';
import { experiences } from '../../data/portfolio';
import { SectionHeading } from '../ui/SectionHeading';

export const Experience = () => {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="section-shell bg-obsidian border-b border-hairline"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          index="02"
          eyebrow="Work History"
          title="Experience"
          headingId="experience-heading"
          subtitle="Hands-on industry internship building and deploying responsive web software."
        />

        <div className="space-y-6">
          {experiences.map((exp, idx) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="luxury-surface luxury-surface-hover rounded-2xl p-7 sm:p-10"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left Meta Column */}
                <div className="lg:col-span-4 space-y-4 lg:border-r lg:border-hairline lg:pr-8">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-ice/10 border border-ice/30 text-ice text-xs font-mono uppercase tracking-widest">
                    <Briefcase size={12} aria-hidden="true" />
                    <span>{exp.type}</span>
                  </div>

                  <div>
                    <h3 className="font-serif text-2xl sm:text-3xl font-medium text-platinum">
                      {exp.role}
                    </h3>
                    <p className="text-base font-medium text-silver mt-1">
                      {exp.company}
                    </p>
                  </div>

                  <div className="space-y-2 pt-2 text-xs font-mono text-silver">
                    <div className="flex items-center gap-2">
                      <Calendar size={14} className="text-electric" aria-hidden="true" />
                      <span>{exp.period}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin size={14} className="text-electric" aria-hidden="true" />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>

                {/* Right Responsibilities & Stack */}
                <div className="lg:col-span-8 space-y-6">
                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-electric mb-4">
                      Key Responsibilities
                    </h4>
                    <ul className="space-y-3.5">
                      {exp.responsibilities.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-base text-platinum/95 leading-relaxed"
                        >
                          <span className="mt-1 p-1 rounded-full bg-electric/15 text-electric shrink-0">
                            <Check size={12} aria-hidden="true" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-5 border-t border-hairline flex flex-wrap items-center gap-2">
                    <span className="text-xs font-mono uppercase tracking-[0.18em] text-muted mr-2">
                      Technologies:
                    </span>
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-full text-xs font-mono bg-navy border border-hairline text-silver"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
