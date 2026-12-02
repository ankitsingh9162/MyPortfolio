import React from 'react';
import { Section } from '../components/Section';
import { HackathonTimeline } from '../components/HackathonTimeline';
import { achievements } from '../data/mockData';

export function Timeline() {
  return (
    <Section id="timeline" className="border-t border-text/10">
      <div className="w-full mb-16 md:mb-24 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
        <div>
          <h2 className="font-serif text-5xl md:text-7xl">Achievements &amp; Recognition.</h2>
        </div>
        <p className="max-w-md text-text/60 font-light leading-relaxed text-right md:text-left self-end">
          Milestones across competitive programming, hackathons, and community mentorship.
        </p>
      </div>

      <HackathonTimeline events={achievements} />
    </Section>
  );
}
