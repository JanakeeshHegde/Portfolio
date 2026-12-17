import { motion } from 'framer-motion';
import { Award, Check } from 'lucide-react';
import { achievements, skillGroups } from '../../data/portfolio';
import { GlassCard } from '../ui/GlassCard';
import { SectionHeading } from '../ui/SectionHeading';

export const Skills = () => {
  return (
    <section
      id="expertise"
      aria-labelledby="expertise-heading"
      className="section-shell bg-navy/55 border-b border-hairline"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-16">
        <div>
          <SectionHeading
            index="03"
            eyebrow="Technical Stack & Achievements"
            title="Expertise"
            headingId="expertise-heading"
            subtitle="Core languages, frameworks, databases, and cloud tooling used to build scalable software systems."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillGroups.map((group, idx) => (
              <GlassCard key={group.category} delay={idx * 0.06} className="p-7 h-full">
                <div className="flex items-center justify-between gap-4 mb-6 pb-4 border-b border-hairline">
                  <div className="flex items-center gap-3.5">
                    <div className="p-2.5 rounded-xl bg-navy border border-hairline text-electric group-hover:border-electric/45 transition-colors">
                      <group.icon size={20} aria-hidden="true" />
                    </div>
                    <h3 className="font-serif text-2xl font-medium text-platinum">
                      {group.category}
                    </h3>
                  </div>
                  <span className="text-xs font-mono text-muted">
                    0{idx + 1}
                  </span>
                </div>

                <ul className="flex flex-wrap gap-2.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-navy border border-hairline text-silver hover:border-electric/50 hover:text-platinum transition-colors"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </GlassCard>
            ))}
          </div>
        </div>

        {/* Verified Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6 }}
          className="luxury-surface rounded-2xl p-7 sm:p-10"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-5 border-b border-hairline">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-navy border border-electric/35 text-ice">
                <Award size={20} aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-mono uppercase tracking-[0.2em] text-electric">
                  Verified Milestones
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-medium text-platinum">
                  Achievements
                </h3>
              </div>
            </div>
          </div>

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {achievements.map((achievement) => (
              <li
                key={achievement}
                className="flex items-start gap-3.5 p-4 rounded-xl bg-navy/85 border border-hairline"
              >
                <span className="mt-0.5 p-1 rounded-full bg-electric/15 text-electric shrink-0">
                  <Check size={13} aria-hidden="true" />
                </span>
                <span className="text-sm sm:text-base text-platinum/95 leading-relaxed">
                  {achievement}
                </span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
};
