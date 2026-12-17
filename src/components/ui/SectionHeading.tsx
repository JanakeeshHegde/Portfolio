import { motion } from 'framer-motion';
import { cn } from '../../hooks/utils';

interface SectionHeadingProps {
  index?: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  className?: string;
  align?: 'left' | 'center';
  headingId?: string;
}

export const SectionHeading = ({
  index,
  eyebrow,
  title,
  subtitle,
  className,
  align = 'left',
  headingId,
}: SectionHeadingProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'mb-12 md:mb-16 space-y-4',
        align === 'center' ? 'text-center max-w-2xl mx-auto' : 'max-w-3xl',
        className
      )}
    >
      {(index || eyebrow) && (
        <div
          className={cn(
            'flex items-center gap-3 text-xs font-mono uppercase tracking-[0.22em] text-electric',
            align === 'center' && 'justify-center'
          )}
        >
          {index && <span className="text-ice">{index}</span>}
          {index && eyebrow && <span className="h-px w-6 bg-electric/40" aria-hidden="true" />}
          {eyebrow && <span>{eyebrow}</span>}
        </div>
      )}

      <h2
        id={headingId}
        className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-platinum leading-[1.1]"
      >
        {title}
      </h2>

      {subtitle && (
        <p className="text-base md:text-lg text-silver leading-relaxed font-light">
          {subtitle}
        </p>
      )}

      <div
        aria-hidden="true"
        className={cn(
          'editorial-rule w-full max-w-xs pt-0',
          align === 'center' && 'mx-auto'
        )}
      />
    </motion.div>
  );
};
