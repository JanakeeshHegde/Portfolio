import { motion } from 'framer-motion';
import { Cloud, Code2, Globe, GraduationCap } from 'lucide-react';
import { developer } from '../../data/portfolio';
import { GlassCard } from '../ui/GlassCard';
import { SectionHeading } from '../ui/SectionHeading';
import { Terminal } from '../ui/Terminal';

export const About = () => {
  const pillars = [
    {
      icon: Code2,
      title: 'MERN Stack Engineering',
      description: 'Full-stack applications built with React.js, Node.js, Express.js, and MongoDB.',
    },
    {
      icon: Globe,
      title: 'Six Live Client Websites',
      description: 'Responsive production websites delivered for businesses across multiple industries.',
    },
    {
      icon: Cloud,
      title: 'Cloud Deployment',
      description: 'Real-world web application deployment workflows including AWS hosting.',
    },
    {
      icon: GraduationCap,
      title: 'ISE Undergraduate',
      description: 'B.E. in Information Science and Engineering at Atria Institute of Technology.',
    },
  ];

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="section-shell bg-navy/55 border-b border-hairline relative"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          index="01"
          eyebrow="Profile & Focus"
          title="About Me"
          headingId="about-heading"
          subtitle="Building scalable software solutions and intelligent digital experiences."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Editorial Summary + Verified Pillars */}
          <div className="lg:col-span-7 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6 }}
              className="luxury-surface rounded-2xl p-7 sm:p-9 space-y-6"
            >
              <p className="font-serif text-2xl sm:text-[1.7rem] text-platinum leading-snug font-normal">
                {developer.summary}
              </p>

              <div className="pt-5 border-t border-hairline flex flex-wrap gap-x-8 gap-y-3 text-xs font-mono uppercase tracking-[0.16em] text-muted">
                <div>
                  <span className="text-electric">Location: </span>
                  <span className="text-platinum">{developer.location}</span>
                </div>
                <div>
                  <span className="text-electric">Focus: </span>
                  <span className="text-platinum">Full-Stack, AI &amp; Cloud</span>
                </div>
              </div>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {pillars.map((pillar, idx) => (
                <GlassCard key={pillar.title} delay={idx * 0.08} className="p-5">
                  <div className="flex items-start gap-4">
                    <div className="p-2.5 rounded-xl bg-navy border border-hairline text-electric group-hover:border-electric/45 transition-colors shrink-0">
                      <pillar.icon size={20} aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-platinum tracking-wide">
                        {pillar.title}
                      </h3>
                      <p className="text-sm text-silver mt-1 leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>

          {/* Interactive Shell Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-5 space-y-4"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-electric">
                Developer Console
              </span>
              <span className="text-xs font-mono text-ice">Interactive</span>
            </div>
            <Terminal />
            <p className="text-xs text-silver leading-relaxed">
              Use quick commands above or type <code className="text-ice">help</code> to
              inspect experience, live client domains, and technical skills.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
