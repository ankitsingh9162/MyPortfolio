import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { Section } from '../components/Section';
import { personalInfo } from '../data/mockData';
import { ArrowUpRight, Loader2, CheckCircle2, XCircle, Mail, Phone, Github, Linkedin } from 'lucide-react';

// Optional EmailJS configuration via environment variables.
// Falls back to opening a pre-filled mailto: draft for Ankit Kumar when unset.
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || '';
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '';
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '';

export function Contact() {
  const formRef = useRef(null);
  const [focused, setFocused] = useState(null);
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'

  const inputClasses = (name) => `
    w-full bg-transparent border-b outline-none
    py-4 text-background placeholder-background/30 font-light text-lg md:text-xl
    transition-all duration-300
    ${focused === name ? 'border-background' : 'border-background/20'}
  `;

  const sendEmail = async (e) => {
    e.preventDefault();
    setStatus('loading');

    const formData = new FormData(formRef.current);
    const senderName = String(formData.get('from_name') || '').trim();
    const senderEmail = String(formData.get('from_email') || '').trim();
    const messageBody = String(formData.get('message') || '').trim();

    if (EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY) {
      try {
        await emailjs.sendForm(
          EMAILJS_SERVICE_ID,
          EMAILJS_TEMPLATE_ID,
          formRef.current,
          EMAILJS_PUBLIC_KEY
        );
        setStatus('success');
        formRef.current.reset();
        setTimeout(() => setStatus('idle'), 5000);
        return;
      } catch {
        setStatus('error');
        setTimeout(() => setStatus('idle'), 5000);
        return;
      }
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${senderName || 'Visitor'}`);
    const body = encodeURIComponent(
      `Name: ${senderName}\nEmail: ${senderEmail}\n\n${messageBody}`
    );
    window.location.href = `mailto:${personalInfo.contact.email}?subject=${subject}&body=${body}`;
    setStatus('success');
    formRef.current.reset();
    setTimeout(() => setStatus('idle'), 5000);
  };

  return (
    <Section id="contact" dark className="pt-32 pb-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-12">
        {/* Left Column — Info */}
        <div className="flex flex-col justify-between">
          <div className="flex flex-col gap-6">
            <h2 className="font-serif text-6xl md:text-8xl leading-[0.9]">
              Let&apos;s Build<br />Together.
            </h2>
            <p className="text-background/60 font-light max-w-sm text-lg mt-6">
              Open to software engineering internships, full-stack MERN projects, and data-driven product collaborations.
            </p>
          </div>

          <div className="mt-20 md:mt-32 flex flex-col gap-8">
            <div>
              <span className="uppercase tracking-widest text-xs font-semibold text-background/40 block mb-3">
                Email
              </span>
              <a
                href={`mailto:${personalInfo.contact.email}`}
                className="text-xl md:text-2xl hover:text-terracotta transition-colors flex items-center gap-2 group w-max"
              >
                <Mail size={20} className="opacity-60 shrink-0" />
                {personalInfo.contact.email}
                <ArrowUpRight size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </a>
            </div>

            {personalInfo.contact.phone && (
              <div>
                <span className="uppercase tracking-widest text-xs font-semibold text-background/40 block mb-3">
                  Mobile
                </span>
                <a
                  href={`tel:${personalInfo.contact.phone.replace(/[^+\d]/g, '')}`}
                  className="text-lg md:text-xl hover:text-terracotta transition-colors flex items-center gap-2 group w-max"
                >
                  <Phone size={18} className="opacity-60 shrink-0" />
                  {personalInfo.contact.phone}
                </a>
              </div>
            )}

            <div className="flex gap-8">
              <a
                href={`https://${personalInfo.contact.github}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-sage transition-colors flex items-center gap-2 underline underline-offset-4 decoration-background/30"
              >
                <Github size={16} className="opacity-70" />
                GitHub
              </a>
              <a
                href={`https://${personalInfo.contact.linkedin}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-sage transition-colors flex items-center gap-2 underline underline-offset-4 decoration-background/30"
              >
                <Linkedin size={16} className="opacity-70" />
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        {/* Right Column — Form */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="flex flex-col justify-center"
        >
          <form ref={formRef} className="flex flex-col gap-10" onSubmit={sendEmail}>
            <div className="relative">
              <input
                type="text"
                name="from_name"
                placeholder="What's your name?"
                required
                className={inputClasses('name')}
                onFocus={() => setFocused('name')}
                onBlur={() => setFocused(null)}
              />
              <motion.div
                animate={{ width: focused === 'name' ? '100%' : '0%' }}
                className="absolute bottom-0 left-0 h-[1px] bg-background pointer-events-none"
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>

            <div className="relative">
              <input
                type="email"
                name="from_email"
                placeholder="Enter your email id"
                required
                className={inputClasses('email')}
                onFocus={() => setFocused('email')}
                onBlur={() => setFocused(null)}
              />
              <motion.div
                animate={{ width: focused === 'email' ? '100%' : '0%' }}
                className="absolute bottom-0 left-0 h-[1px] bg-background pointer-events-none"
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>

            <div className="relative mt-4">
              <textarea
                name="message"
                placeholder="Tell me about your project..."
                rows={4}
                required
                className={`resize-none ${inputClasses('message')}`}
                onFocus={() => setFocused('message')}
                onBlur={() => setFocused(null)}
              />
              <motion.div
                animate={{ width: focused === 'message' ? '100%' : '0%' }}
                className="absolute bottom-0 left-0 h-[1px] bg-background pointer-events-none"
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>

            <button
              type="submit"
              disabled={status === 'loading'}
              className="group mt-4 relative overflow-hidden py-4 px-8 border border-background/20 rounded-full flex items-center justify-between hover:border-background transition-colors duration-500 w-full sm:w-auto disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <span className="relative z-10 uppercase tracking-widest text-sm font-semibold group-hover:text-text transition-colors duration-500 flex items-center gap-2">
                {status === 'loading' ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Sending...
                  </>
                ) : (
                  'Send Message'
                )}
              </span>
              <motion.div className="absolute inset-0 bg-background origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out z-0" />
              <ArrowUpRight size={20} className="relative z-10 group-hover:text-text group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-500" />
            </button>

            <AnimatePresence>
              {status === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex items-center gap-3 text-green-400 text-sm font-medium"
                >
                  <CheckCircle2 size={18} />
                  {EMAILJS_SERVICE_ID
                    ? "Message sent! I'll get back to you soon."
                    : `Ready in your email app for ${personalInfo.contact.email}.`}
                </motion.div>
              )}
              {status === 'error' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex items-center gap-3 text-red-400 text-sm font-medium"
                >
                  <XCircle size={18} />
                  Something went wrong. Please email me directly at {personalInfo.contact.email}.
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </motion.div>
      </div>

      <div className="mt-32 pt-8 border-t border-background/10 text-center text-sm tracking-widest uppercase font-light text-background/40">
        &copy; {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
      </div>
    </Section>
  );
}
