import React from 'react';
import { motion } from 'framer-motion';
import { Section } from '../components/Section';
import { training, certificates } from '../data/mockData';
import { Award } from 'lucide-react';

export function TrainingAndCerts() {
  return (
    <Section id="training" className="border-t border-text/10">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16">
        <div className="md:col-span-4">
          <h2 className="font-serif text-4xl md:text-5xl">Training &amp; Certifications.</h2>
          <p className="mt-6 text-text/60 font-light leading-relaxed">
            Structured hands-on training in data analytics and verified technical certifications.
          </p>
        </div>

        <div className="md:col-span-8 flex flex-col gap-16 md:pl-12">
          {/* Training */}
          <div className="flex flex-col gap-8">
            <h3 className="uppercase tracking-widest text-xs font-semibold text-text/50">
              Training
            </h3>
            {training.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6 }}
                className="flex flex-col gap-4 pb-10 border-b border-text/10"
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                  <h4 className="font-serif text-2xl md:text-3xl">{item.title}</h4>
                  <span className="text-xs uppercase tracking-widest text-text/50 shrink-0">
                    {item.period}
                  </span>
                </div>
                <p className="text-text/60 font-light text-base">
                  {item.organization}
                </p>
                <ul className="flex flex-col gap-2 text-text/75 font-light leading-relaxed mt-1">
                  {item.highlights.map((point, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="text-xs font-mono text-terracotta mt-1.5">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2 mt-2">
                  {item.tools.map((tool) => (
                    <span
                      key={tool}
                      className="text-xs px-3 py-1 rounded-full border border-text/15 text-text/70 font-light"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Certificates */}
          <div className="flex flex-col gap-6">
            <h3 className="uppercase tracking-widest text-xs font-semibold text-text/50">
              Certificates
            </h3>
            <div className="flex flex-col">
              {certificates.map((cert, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-5 border-b border-text/10 last:border-0"
                >
                  <div className="flex items-center gap-3">
                    <Award size={16} className="text-terracotta shrink-0" />
                    <div>
                      <p className="font-serif text-lg md:text-xl">{cert.title}</p>
                      <p className="text-xs uppercase tracking-widest text-text/50 mt-0.5">
                        {cert.issuer}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs uppercase tracking-widest text-text/45 shrink-0 pl-7 sm:pl-0">
                    {cert.date}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
