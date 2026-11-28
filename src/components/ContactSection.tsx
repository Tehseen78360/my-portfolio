import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  PencilLine,
  Send,
} from 'lucide-react';

interface ContactSectionProps {
  contact: {
    email: string;
    linkedinUrl: string;
    githubUrl: string;
    location: string;
  };
  onEditContact: () => void;
}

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

export const ContactSection: React.FC<ContactSectionProps> = ({ contact, onEditContact }) => {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const isPlaceholderEmail = contact.email.includes('[') || contact.email.includes('example.com');
  const isPlaceholderUrl = (url: string) =>
    url.includes('your-profile') || url.includes('your-username') || !url.startsWith('http');

  const validate = (form: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailRegex.test(form.email.trim())) {
      nextErrors.email = 'Please provide a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      nextErrors.subject = 'Please add a clear subject (at least 3 characters).';
    }
    if (!form.message.trim() || form.message.trim().length < 15) {
      nextErrors.message = 'Please write a message of at least 15 characters.';
    }
    return nextErrors;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    const updated = { ...values, [field]: value };
    setValues(updated);
    if (errors[field]) {
      const nextValidation = validate(updated);
      setErrors((prev) => ({ ...prev, [field]: nextValidation[field] }));
    }
    if (submitStatus !== 'idle') {
      setSubmitStatus('idle');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitStatus('error');
      return;
    }
    setErrors({});
    setSubmitStatus('success');
    setValues({ name: '', email: '', subject: '', message: '' });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Clipboard fallback ignored if blocked in iframe
    }
  };

  return (
    <section
      id="contact"
      className="py-20 lg:py-24 bg-[#F5F6FA] dark:bg-[#091426] border-b border-[#E3E5F2] dark:border-[#1B2B47]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-sm font-medium text-[#5B4BC4] dark:text-[#B8ADF8] mb-2">
              Contact
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B192C] dark:text-white">
              Let’s Connect &amp; Collaborate
            </h2>
            <p className="text-sm text-[#4A5873] dark:text-[#9CADCA] mt-2 max-w-2xl">
              Open to AI/ML internships, academic research collaborations, and data analytics opportunities. Update your real email and profile links anytime.
            </p>
          </div>

          <button
            type="button"
            onClick={onEditContact}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium border border-[#DCE0EE] dark:border-[#233554] bg-white dark:bg-[#0D1B33] text-[#0B192C] dark:text-[#E8E4FA] hover:border-[#7C6AE6] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <PencilLine className="w-3.5 h-3.5" />
            <span>Edit Contact Links</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Direct Channels */}
          <div className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-8 rounded-2xl border border-[#E2E5F2] dark:border-[#1D2F4E] bg-white dark:bg-[#0C192F]">
            <div>
              <h3 className="font-display text-xl font-bold text-[#0B192C] dark:text-white mb-2">
                Direct Channels
              </h3>
              <p className="text-sm text-[#4A5873] dark:text-[#A9B8D4] leading-relaxed mb-8">
                Recruiters, professors, and engineering teams can reach out directly via email or connect on LinkedIn and GitHub.
              </p>

              <div className="space-y-5">
                <div className="p-4 rounded-xl border border-[#ECEDF6] dark:border-[#192B4A] bg-[#FAFBFD] dark:bg-[#091426]">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-lg bg-[#ECE8FA] dark:bg-[#172848] text-[#0B192C] dark:text-[#C8BFF8] flex items-center justify-center shrink-0">
                        <Mail className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-[#596883] dark:text-[#8E9FBF]">
                          Email Address {isPlaceholderEmail ? '(Placeholder)' : ''}
                        </p>
                        <p className="text-sm font-medium text-[#0B192C] dark:text-white truncate">
                          {contact.email}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-medium text-[#5B4BC4] dark:text-[#B8ADF8] hover:bg-[#ECE8FA] dark:hover:bg-[#172848] transition-colors cursor-pointer shrink-0"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                </div>

                <a
                  href={contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => {
                    if (isPlaceholderUrl(contact.linkedinUrl)) {
                      e.preventDefault();
                      onEditContact();
                    }
                  }}
                  className="flex items-center justify-between gap-3 p-4 rounded-xl border border-[#ECEDF6] dark:border-[#192B4A] bg-[#FAFBFD] dark:bg-[#091426] hover:border-[#7C6AE6] transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-lg bg-[#ECE8FA] dark:bg-[#172848] text-[#0B192C] dark:text-[#C8BFF8] flex items-center justify-center shrink-0">
                      <Linkedin className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-[#596883] dark:text-[#8E9FBF]">
                        LinkedIn Profile
                      </p>
                      <p className="text-sm font-medium text-[#0B192C] dark:text-white truncate">
                        {contact.linkedinUrl}
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-[#596883] dark:text-[#98A7C4] shrink-0" />
                </a>

                <a
                  href={contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => {
                    if (isPlaceholderUrl(contact.githubUrl)) {
                      e.preventDefault();
                      onEditContact();
                    }
                  }}
                  className="flex items-center justify-between gap-3 p-4 rounded-xl border border-[#ECEDF6] dark:border-[#192B4A] bg-[#FAFBFD] dark:bg-[#091426] hover:border-[#7C6AE6] transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-lg bg-[#ECE8FA] dark:bg-[#172848] text-[#0B192C] dark:text-[#C8BFF8] flex items-center justify-center shrink-0">
                      <Github className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-[#596883] dark:text-[#8E9FBF]">
                        GitHub Profile
                      </p>
                      <p className="text-sm font-medium text-[#0B192C] dark:text-white truncate">
                        {contact.githubUrl}
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-[#596883] dark:text-[#98A7C4] shrink-0" />
                </a>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#ECEDF6] dark:border-[#182946] flex items-center gap-2.5 text-xs text-[#596883] dark:text-[#8E9FBF]">
              <MapPin className="w-4 h-4 text-[#5B4BC4] dark:text-[#B8ADF8] shrink-0" />
              <span>Location: {contact.location}</span>
            </div>
          </div>

          {/* Right Contact Form */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl border border-[#E2E5F2] dark:border-[#1D2F4E] bg-white dark:bg-[#0C192F]">
            <h3 className="font-display text-xl font-bold text-[#0B192C] dark:text-white mb-2">
              Send a Message
            </h3>
            <p className="text-sm text-[#4A5873] dark:text-[#A9B8D4] mb-6">
              Fill out the form below to send an inquiry. All fields are validated before submission.
            </p>

            {submitStatus === 'success' && (
              <div
                role="status"
                className="mb-6 p-4 rounded-xl border border-emerald-300 dark:border-emerald-700/70 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 flex items-start gap-3"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold">Message validated and prepared</p>
                  <p className="text-xs mt-1 leading-relaxed">
                    Thank you for reaching out. Since this portfolio runs purely on the frontend without backend servers, connect a form service or use the direct email channel above when deploying live.
                  </p>
                </div>
              </div>
            )}

            {submitStatus === 'error' && (
              <div
                role="alert"
                className="mb-6 p-4 rounded-xl border border-rose-300 dark:border-rose-700/70 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200 flex items-start gap-3"
              >
                <AlertCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold">Please review the highlighted fields</p>
                  <p className="text-xs mt-1">
                    Make sure your name, email address, subject, and message meet the required format.
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-[#0B192C] dark:text-[#E8E4FA] mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={values.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder="Alex Morgan"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className={`w-full px-4 py-2.5 rounded-lg text-sm bg-[#FAFBFD] dark:bg-[#081224] text-[#0B192C] dark:text-white border transition-colors focus:outline-none focus:ring-2 focus:ring-[#7C6AE6] ${
                      errors.name
                        ? 'border-rose-500 dark:border-rose-400'
                        : 'border-[#D5D9EC] dark:border-[#24375A]'
                    }`}
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-600 dark:text-rose-400"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-[#0B192C] dark:text-[#E8E4FA] mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={values.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="alex@organization.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className={`w-full px-4 py-2.5 rounded-lg text-sm bg-[#FAFBFD] dark:bg-[#081224] text-[#0B192C] dark:text-white border transition-colors focus:outline-none focus:ring-2 focus:ring-[#7C6AE6] ${
                      errors.email
                        ? 'border-rose-500 dark:border-rose-400'
                        : 'border-[#D5D9EC] dark:border-[#24375A]'
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-600 dark:text-rose-400"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold text-[#0B192C] dark:text-[#E8E4FA] mb-1.5"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={values.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  placeholder="Internship Opportunity / AI Project Inquiry"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  className={`w-full px-4 py-2.5 rounded-lg text-sm bg-[#FAFBFD] dark:bg-[#081224] text-[#0B192C] dark:text-white border transition-colors focus:outline-none focus:ring-2 focus:ring-[#7C6AE6] ${
                    errors.subject
                      ? 'border-rose-500 dark:border-rose-400'
                      : 'border-[#D5D9EC] dark:border-[#24375A]'
                  }`}
                />
                {errors.subject && (
                  <p
                    id="contact-subject-error"
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-600 dark:text-rose-400"
                  >
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.subject}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-[#0B192C] dark:text-[#E8E4FA] mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={values.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  placeholder="Share details about your opportunity, research topic, or question..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className={`w-full px-4 py-2.5 rounded-lg text-sm bg-[#FAFBFD] dark:bg-[#081224] text-[#0B192C] dark:text-white border transition-colors focus:outline-none focus:ring-2 focus:ring-[#7C6AE6] resize-y ${
                    errors.message
                      ? 'border-rose-500 dark:border-rose-400'
                      : 'border-[#D5D9EC] dark:border-[#24375A]'
                  }`}
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-600 dark:text-rose-400"
                  >
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-sm font-medium bg-[#0B192C] text-white hover:bg-[#172E50] dark:bg-[#B8ADF8] dark:text-[#07101F] dark:hover:bg-[#D0C8FC] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Send className="w-4 h-4" />
                <span>Send Message</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
