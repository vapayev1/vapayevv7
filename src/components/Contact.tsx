import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import {
  Send,
  Phone,
  Mail,
  MapPin,
  CheckCircle2,
  Bot,
  Sparkles,
  ArrowRight,
  MessageSquare,
  ShieldCheck,
} from 'lucide-react';
import { Language, SocialLinks } from '../types';
import { translations } from '../i18n/translations';

interface ContactProps {
  currentLang: Language;
  socialLinks: SocialLinks;
  onShowToast: (type: 'success' | 'error' | 'info', title: string, message: string) => void;
}

export const Contact: React.FC<ContactProps> = ({ currentLang, socialLinks, onShowToast }) => {
  const t = translations[currentLang];

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.firstName.trim()) errs.firstName = t.contact.errors.required;
    if (!formData.lastName.trim()) errs.lastName = t.contact.errors.required;
    if (!formData.phone.trim()) {
      errs.phone = t.contact.errors.required;
    } else if (formData.phone.trim().length < 7) {
      errs.phone = t.contact.errors.invalidPhone;
    }
    if (!formData.message.trim()) {
      errs.message = t.contact.errors.required;
    } else if (formData.message.trim().length < 10) {
      errs.message = t.contact.errors.tooShort;
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setSubmitted(true);
        // Trigger celebratory confetti
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#3b82f6', '#10b981', '#6366f1', '#f59e0b'],
        });

        onShowToast(
          'success',
          t.contact.successTitle,
          data.telegramDispatched
            ? `${t.contact.successMessage} (Telegramga yetkazildi)`
            : t.contact.successMessage
        );
      } else {
        onShowToast('error', 'Error', data.error || 'Failed to submit form. Please try again.');
      }
    } catch (err) {
      console.error(err);
      onShowToast('error', 'Network Error', 'Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 text-xs font-semibold uppercase tracking-wider mb-4 border border-blue-500/20"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>{t.contact.badge}</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-zinc-950 dark:text-white"
          >
            {t.contact.title}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 mt-4"
          >
            {t.contact.subtitle}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Direct Info & Telegram Badge */}
          <div className="lg:col-span-5 space-y-6">
            {/* Telegram Bot Real-Time Dispatch Card */}
            <div className="p-6 rounded-3xl bg-gradient-to-br from-blue-600/10 via-indigo-500/5 to-transparent border border-blue-500/30 dark:border-blue-500/20 shadow-sm backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-md">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-zinc-950 dark:text-white">
                    Telegram Bot Integration
                  </h4>
                  <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Real-time instant alert
                  </span>
                </div>
              </div>

              <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {t.contact.telegramNotice}
              </p>

              <div className="mt-4 pt-4 border-t border-blue-500/20 flex items-center justify-between text-xs font-mono text-zinc-500">
                <span>{t.contact.quickResponse}</span>
                <ShieldCheck className="w-4 h-4 text-blue-500" />
              </div>
            </div>

            {/* Direct Contact Cards */}
            <div className="space-y-3">
              {/* Phone */}
              <a
                href={`tel:${socialLinks.phone}`}
                className="flex items-center gap-4 p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200/80 dark:border-zinc-800/80 hover:border-blue-500/40 hover:shadow-md transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 flex items-center justify-center text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] font-mono text-zinc-400 uppercase">
                    Phone / Telefon
                  </div>
                  <div className="text-sm font-bold text-zinc-950 dark:text-white">
                    {socialLinks.phone}
                  </div>
                </div>
              </a>

              {/* Telegram */}
              <a
                href={socialLinks.telegram}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200/80 dark:border-zinc-800/80 hover:border-blue-500/40 hover:shadow-md transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 flex items-center justify-center text-sky-500 group-hover:scale-110 transition-transform">
                  <Send className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] font-mono text-zinc-400 uppercase">
                    Telegram Direct
                  </div>
                  <div className="text-sm font-bold text-zinc-950 dark:text-white">
                    @vapayevvv
                  </div>
                </div>
              </a>

              {/* Email */}
              <a
                href={`mailto:${socialLinks.email}`}
                className="flex items-center gap-4 p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200/80 dark:border-zinc-800/80 hover:border-blue-500/40 hover:shadow-md transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 flex items-center justify-center text-rose-500 group-hover:scale-110 transition-transform">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] font-mono text-zinc-400 uppercase">
                    Email
                  </div>
                  <div className="text-sm font-bold text-zinc-950 dark:text-white truncate max-w-[240px]">
                    {socialLinks.email}
                  </div>
                </div>
              </a>

              {/* Location */}
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200/80 dark:border-zinc-800/80">
                <div className="w-10 h-10 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 flex items-center justify-center text-emerald-500">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] font-mono text-zinc-400 uppercase">
                    Location
                  </div>
                  <div className="text-sm font-bold text-zinc-950 dark:text-white">
                    Uzbekistan, Xiva (UTC+5)
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Form */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-3xl bg-zinc-50 dark:bg-zinc-900/70 border border-zinc-200/80 dark:border-zinc-800/80 shadow-xl backdrop-blur-md">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="text-center py-10"
                  >
                    <div className="w-16 h-16 rounded-3xl bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 flex items-center justify-center mx-auto mb-6 shadow-lg">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>

                    <h3 className="text-2xl font-bold text-zinc-950 dark:text-white">
                      {t.contact.successTitle}
                    </h3>

                    <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-md mx-auto mt-3 leading-relaxed">
                      {t.contact.successMessage}
                    </p>

                    <div className="mt-8 p-4 rounded-2xl bg-zinc-100 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700/60 text-xs text-left max-w-md mx-auto space-y-1.5">
                      <div className="font-semibold text-zinc-700 dark:text-zinc-300">
                        {formData.firstName} {formData.lastName} ({formData.phone})
                      </div>
                      <div className="text-zinc-500 italic">"{formData.message}"</div>
                    </div>

                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({ firstName: '', lastName: '', phone: '', message: '' });
                      }}
                      className="mt-8 px-6 py-2.5 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md transition-all"
                    >
                      {t.contact.sendAnother}
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-5"
                  >
                    {/* First & Last Name row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                          {t.contact.firstName} *
                        </label>
                        <input
                          type="text"
                          value={formData.firstName}
                          onChange={(e) => {
                            setFormData({ ...formData, firstName: e.target.value });
                            if (errors.firstName) setErrors({ ...errors, firstName: '' });
                          }}
                          placeholder={t.contact.placeholderFirstName}
                          className={`w-full px-4 py-3 text-sm rounded-2xl bg-white dark:bg-zinc-950 border ${
                            errors.firstName
                              ? 'border-rose-500 focus:border-rose-500'
                              : 'border-zinc-200 dark:border-zinc-800 focus:border-blue-500'
                          } text-zinc-900 dark:text-white placeholder-zinc-400 focus:outline-none transition-colors shadow-xs`}
                        />
                        {errors.firstName && (
                          <span className="text-[11px] text-rose-500 mt-1 block">
                            {errors.firstName}
                          </span>
                        )}
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                          {t.contact.lastName} *
                        </label>
                        <input
                          type="text"
                          value={formData.lastName}
                          onChange={(e) => {
                            setFormData({ ...formData, lastName: e.target.value });
                            if (errors.lastName) setErrors({ ...errors, lastName: '' });
                          }}
                          placeholder={t.contact.placeholderLastName}
                          className={`w-full px-4 py-3 text-sm rounded-2xl bg-white dark:bg-zinc-950 border ${
                            errors.lastName
                              ? 'border-rose-500 focus:border-rose-500'
                              : 'border-zinc-200 dark:border-zinc-800 focus:border-blue-500'
                          } text-zinc-900 dark:text-white placeholder-zinc-400 focus:outline-none transition-colors shadow-xs`}
                        />
                        {errors.lastName && (
                          <span className="text-[11px] text-rose-500 mt-1 block">
                            {errors.lastName}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                        {t.contact.phoneNumber} *
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => {
                          setFormData({ ...formData, phone: e.target.value });
                          if (errors.phone) setErrors({ ...errors, phone: '' });
                        }}
                        placeholder={t.contact.placeholderPhone}
                        className={`w-full px-4 py-3 text-sm rounded-2xl bg-white dark:bg-zinc-950 border ${
                          errors.phone
                            ? 'border-rose-500 focus:border-rose-500'
                            : 'border-zinc-200 dark:border-zinc-800 focus:border-blue-500'
                        } text-zinc-900 dark:text-white placeholder-zinc-400 focus:outline-none transition-colors shadow-xs`}
                      />
                      {errors.phone && (
                        <span className="text-[11px] text-rose-500 mt-1 block">
                          {errors.phone}
                        </span>
                      )}
                    </div>

                    {/* Message */}
                    <div>
                      <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                        {t.contact.message} *
                      </label>
                      <textarea
                        rows={4}
                        value={formData.message}
                        onChange={(e) => {
                          setFormData({ ...formData, message: e.target.value });
                          if (errors.message) setErrors({ ...errors, message: '' });
                        }}
                        placeholder={t.contact.placeholderMessage}
                        className={`w-full px-4 py-3 text-sm rounded-2xl bg-white dark:bg-zinc-950 border ${
                          errors.message
                            ? 'border-rose-500 focus:border-rose-500'
                            : 'border-zinc-200 dark:border-zinc-800 focus:border-blue-500'
                        } text-zinc-900 dark:text-white placeholder-zinc-400 focus:outline-none transition-colors resize-none shadow-xs`}
                      />
                      {errors.message && (
                        <span className="text-[11px] text-rose-500 mt-1 block">
                          {errors.message}
                        </span>
                      )}
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={loading}
                      id="contact-form-submit-btn"
                      className="w-full py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-500 disabled:opacity-60 text-white font-semibold text-sm shadow-xl shadow-blue-600/25 flex items-center justify-center gap-2 transition-all hover:scale-[1.01] active:scale-[0.99]"
                    >
                      {loading ? (
                        <span className="flex items-center gap-2">
                          <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          <span>{t.contact.submitting}</span>
                        </span>
                      ) : (
                        <>
                          <span>{t.contact.submitButton}</span>
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
