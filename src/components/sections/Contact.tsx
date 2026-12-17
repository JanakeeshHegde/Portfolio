import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { developer } from '../../data/portfolio';
import { Button } from '../ui/Button';
import { SectionHeading } from '../ui/SectionHeading';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (values.subject.trim().length < 3) {
    errors.subject = 'Please provide a brief subject.';
  }
  if (values.message.trim().length < 10) {
    errors.message = 'Please enter a message of at least 10 characters.';
  }
  return errors;
}

export const Contact = () => {
  const [formData, setFormData] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [fieldErrors, setFieldErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleFieldChange = (field: keyof FormValues, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (status === 'error') {
      setStatus('idle');
      setErrorMessage('');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const errors = validateForm(formData);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setFieldErrors({});
    setStatus('sending');
    setErrorMessage('');

    try {
      const formId = import.meta.env.VITE_FORMSPREE_ID?.trim();

      if (!formId || formId === 'YOUR_FORM_ID_HERE') {
        setStatus('error');
        setErrorMessage(
          `Direct form delivery is currently unavailable. Please email ${developer.email} directly.`
        );
        return;
      }

      const response = await fetch(`https://formspree.io/f/${formId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim(),
          _subject: `Portfolio Inquiry: ${formData.subject.trim()}`,
          _replyto: formData.email.trim(),
        }),
      });

      if (response.ok) {
        setStatus('sent');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        const result = await response.json().catch(() => ({}));
        setStatus('error');
        setErrorMessage(
          result.errors?.[0]?.message ||
            'Unable to send your message right now. Please try again or reach out via email.'
        );
      }
    } catch {
      setStatus('error');
      setErrorMessage(
        'Network error while sending your message. Please check your connection and try again.'
      );
    }
  };

  const contactItems = [
    {
      icon: Mail,
      label: 'Email',
      value: developer.email,
      href: `mailto:${developer.email}`,
    },
    {
      icon: Phone,
      label: 'Phone',
      value: developer.phone,
      href: developer.phoneHref,
    },
    {
      icon: MapPin,
      label: 'Location',
      value: developer.location,
      href: undefined,
    },
  ];

  const inputBaseClass =
    'w-full px-4 py-3.5 rounded-xl bg-navy border text-sm text-platinum placeholder:text-muted focus:outline-none transition-colors';

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="section-shell bg-navy/55"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          index="07"
          eyebrow="Contact"
          title="Let’s Start a Conversation"
          headingId="contact-heading"
          subtitle="Open to software engineering roles, full-stack development, and intelligent AI & cloud engineering collaborations."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Contact Details Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-4">
              {contactItems.map((item, idx) => {
                const content = (
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-navy border border-hairline text-electric shrink-0">
                      <item.icon size={19} aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-muted">
                        {item.label}
                      </p>
                      <p className="text-sm sm:text-base font-medium text-platinum truncate mt-0.5">
                        {item.value}
                      </p>
                    </div>
                  </div>
                );

                return item.href ? (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.08 }}
                    className="block luxury-surface luxury-surface-hover rounded-2xl p-5"
                  >
                    {content}
                  </motion.a>
                ) : (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.08 }}
                    className="luxury-surface rounded-2xl p-5"
                  >
                    {content}
                  </motion.div>
                );
              })}
            </div>

            <div className="luxury-surface rounded-2xl p-6 space-y-4">
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-electric">
                Profiles
              </p>
              <div className="space-y-3">
                {developer.socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target={social.name === 'Email' ? undefined : '_blank'}
                    rel={social.name === 'Email' ? undefined : 'noopener noreferrer'}
                    aria-label={`${social.name} (${social.label})`}
                    title={`${social.name} — ${social.label}`}
                    className="group flex items-center justify-between gap-3 py-2.5 px-3.5 rounded-xl bg-navy border border-hairline hover:border-electric/50 hover:bg-elevated text-sm text-silver hover:text-platinum transition-all duration-300"
                  >
                    <span className="inline-flex items-center gap-3 min-w-0">
                      <span className="p-1.5 rounded-lg bg-surface border border-hairline text-electric group-hover:border-ice/50 group-hover:text-ice transition-colors shrink-0">
                        <social.icon size={15} aria-hidden="true" />
                      </span>
                      <span className="truncate font-medium text-platinum">
                        {social.name}
                      </span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono text-silver group-hover:text-ice transition-colors shrink-0">
                      <span className="hidden sm:inline">{social.label}</span>
                      <ArrowUpRight
                        size={13}
                        className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                        aria-hidden="true"
                      />
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 luxury-surface rounded-2xl p-6 sm:p-9"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-mono uppercase tracking-[0.16em] text-silver"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Your name"
                    value={formData.name}
                    onChange={(e) => handleFieldChange('name', e.target.value)}
                    aria-invalid={Boolean(fieldErrors.name)}
                    aria-describedby={fieldErrors.name ? 'contact-name-error' : undefined}
                    className={`${inputBaseClass} ${
                      fieldErrors.name
                        ? 'border-danger/70 focus:border-danger'
                        : 'border-hairline focus:border-electric'
                    }`}
                  />
                  {fieldErrors.name && (
                    <p id="contact-name-error" className="text-xs text-danger">
                      {fieldErrors.name}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-mono uppercase tracking-[0.16em] text-silver"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    aria-invalid={Boolean(fieldErrors.email)}
                    aria-describedby={fieldErrors.email ? 'contact-email-error' : undefined}
                    className={`${inputBaseClass} ${
                      fieldErrors.email
                        ? 'border-danger/70 focus:border-danger'
                        : 'border-hairline focus:border-electric'
                    }`}
                  />
                  {fieldErrors.email && (
                    <p id="contact-email-error" className="text-xs text-danger">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-mono uppercase tracking-[0.16em] text-silver"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  placeholder="Project inquiry or opportunity"
                  value={formData.subject}
                  onChange={(e) => handleFieldChange('subject', e.target.value)}
                  aria-invalid={Boolean(fieldErrors.subject)}
                  aria-describedby={fieldErrors.subject ? 'contact-subject-error' : undefined}
                  className={`${inputBaseClass} ${
                    fieldErrors.subject
                      ? 'border-danger/70 focus:border-danger'
                      : 'border-hairline focus:border-electric'
                  }`}
                />
                {fieldErrors.subject && (
                  <p id="contact-subject-error" className="text-xs text-danger">
                    {fieldErrors.subject}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-mono uppercase tracking-[0.16em] text-silver"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  placeholder="Share details about your project, timeline, or role..."
                  value={formData.message}
                  onChange={(e) => handleFieldChange('message', e.target.value)}
                  aria-invalid={Boolean(fieldErrors.message)}
                  aria-describedby={fieldErrors.message ? 'contact-message-error' : undefined}
                  className={`${inputBaseClass} resize-none ${
                    fieldErrors.message
                      ? 'border-danger/70 focus:border-danger'
                      : 'border-hairline focus:border-electric'
                  }`}
                />
                {fieldErrors.message && (
                  <p id="contact-message-error" className="text-xs text-danger">
                    {fieldErrors.message}
                  </p>
                )}
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                disabled={status === 'sending'}
                className="w-full gap-2.5"
              >
                {status === 'sending' ? (
                  <>
                    <span
                      aria-hidden="true"
                      className="w-4 h-4 border-2 border-obsidian/30 border-t-obsidian rounded-full animate-spin"
                    />
                    <span>Sending Message...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send size={16} aria-hidden="true" />
                  </>
                )}
              </Button>

              {status === 'sent' && (
                <div
                  role="status"
                  className="flex items-start gap-3 p-4 rounded-xl bg-ice/10 border border-ice/35 text-ice"
                >
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
                  <p className="text-sm">
                    Thank you. Your message has been sent and I will respond shortly.
                  </p>
                </div>
              )}

              {status === 'error' && (
                <div
                  role="alert"
                  className="flex items-start gap-3 p-4 rounded-xl bg-danger/10 border border-danger/35 text-danger"
                >
                  <AlertCircle size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
                  <p className="text-sm">{errorMessage}</p>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
