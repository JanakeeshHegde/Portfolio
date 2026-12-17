import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Expand, Globe, X } from 'lucide-react';
import { clientWork, type ClientWorkItem } from '../../data/portfolio';
import { SectionHeading } from '../ui/SectionHeading';

export const ClientWork = () => {
  const [previewItem, setPreviewItem] = useState<ClientWorkItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPreviewItem(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section
      id="client-work"
      aria-labelledby="client-work-heading"
      className="section-shell bg-navy/55 border-b border-hairline"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <SectionHeading
            index="05"
            eyebrow="Selected Client Work"
            title="Live Client Websites"
            headingId="client-work-heading"
            subtitle="Six production websites designed, built, and deployed for independent businesses and engineering organizations."
            className="mb-0 md:mb-0"
          />
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full luxury-surface text-xs font-mono uppercase tracking-[0.18em] text-platinum shrink-0 self-start md:self-auto">
            <span className="h-2 w-2 rounded-full bg-ice" aria-hidden="true" />
            <span>6 Live Deployments</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {clientWork.map((client, idx) => (
            <motion.article
              key={client.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, delay: idx * 0.06 }}
              className="luxury-surface luxury-surface-hover rounded-2xl overflow-hidden flex flex-col group"
            >
              {/* Framed Browser Showcase */}
              <div className="p-3 bg-navy/85 border-b border-hairline">
                <div className="luxury-frame rounded-xl overflow-hidden">
                  <div className="px-3.5 py-2 flex items-center justify-between border-b border-hairline bg-navy">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="w-2 h-2 rounded-full bg-muted/45" />
                      <span className="w-2 h-2 rounded-full bg-silver/35" />
                      <span className="w-2 h-2 rounded-full bg-ice/65" />
                    </div>
                    <span className="text-[11px] font-mono text-silver truncate max-w-[175px]">
                      {client.domain}
                    </span>
                    <button
                      type="button"
                      onClick={() => setPreviewItem(client)}
                      aria-label={`Enlarge preview of ${client.name}`}
                      className="p-1 text-silver hover:text-ice transition-colors cursor-pointer"
                    >
                      <Expand size={13} aria-hidden="true" />
                    </button>
                  </div>

                  <div className="relative aspect-[16/10] overflow-hidden bg-obsidian">
                    <img
                      src={client.image}
                      alt={`Live website preview for ${client.name}`}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/55 via-transparent to-transparent opacity-60"
                    />
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-[0.18em]">
                    <span className="text-electric">{client.category}</span>
                    <span className="text-muted">{client.index}</span>
                  </div>

                  <h3 className="font-serif text-2xl font-medium text-platinum group-hover:text-white transition-colors">
                    {client.name}
                  </h3>

                  <p className="text-sm text-silver leading-relaxed">
                    {client.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-hairline flex items-center justify-between gap-3">
                  <a
                    href={client.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-platinum hover:text-electric transition-colors"
                  >
                    <Globe size={14} className="text-electric" aria-hidden="true" />
                    <span>Visit Website</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setPreviewItem(client)}
                    className="text-xs font-mono text-silver hover:text-ice transition-colors cursor-pointer"
                  >
                    Preview
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Preview Lightbox Modal */}
      <AnimatePresence>
        {previewItem && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="client-preview-title"
            className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setPreviewItem(null)}
              className="fixed inset-0 bg-obsidian/90 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              className="relative z-10 w-full max-w-5xl luxury-surface rounded-2xl overflow-hidden shadow-2xl"
            >
              <div className="px-5 py-4 bg-navy border-b border-hairline flex items-center justify-between gap-4">
                <div>
                  <h3
                    id="client-preview-title"
                    className="font-serif text-xl sm:text-2xl text-platinum"
                  >
                    {previewItem.name}
                  </h3>
                  <p className="text-xs font-mono text-silver">{previewItem.url}</p>
                </div>
                <div className="flex items-center gap-3">
                  <a
                    href={previewItem.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-electric text-obsidian text-xs font-semibold uppercase tracking-wider hover:bg-electric-hover transition-colors"
                  >
                    <span>Visit Website</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setPreviewItem(null)}
                    aria-label="Close preview"
                    className="p-2 rounded-full border border-hairline text-silver hover:text-platinum hover:border-electric transition-colors cursor-pointer"
                  >
                    <X size={18} aria-hidden="true" />
                  </button>
                </div>
              </div>
              <div className="bg-obsidian max-h-[75vh] overflow-auto">
                <img
                  src={previewItem.image}
                  alt={`Full preview of ${previewItem.name}`}
                  className="w-full h-auto block"
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
