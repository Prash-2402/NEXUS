import { siteConfig } from '../config/site';

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const faqData: FAQItem[] = [
  {
    id: 'what-is-nexus',
    question: 'What is NEXUS?',
    answer: `NEXUS is the flagship AI Utsav of ${siteConfig.organizingClub}, the student association of the ${siteConfig.departmentName} at ${siteConfig.institution}. It brings technical, non-technical and cultural events together from ${siteConfig.dates.display}.`,
  },
  {
    id: 'who-can-participate',
    question: 'Who can participate?',
    answer:
      'NEXUS is open to university students across disciplines. Each event lists its own eligibility on its details card.',
  },
  {
    id: 'how-to-register',
    question: 'How do I register?',
    answer:
      'Every event has its own Google Form. Open the event in the Events section and press Register to open its form in a new tab.',
  },
  {
    id: 'multiple-events',
    question: 'Can I take part in more than one event?',
    answer:
      'Yes. You can register for as many events as you like across all three worlds, as long as their timings do not clash. Check the schedule before you sign up.',
  },
  {
    id: 'full-day',
    question: 'An event is listed as full day. Do I get the whole day off?',
    answer:
      'No. The timings shown are the longest an event can run. If an event finishes early, participants leave when it ends, and if you are knocked out, you leave at that point. Yellow forms are given only for the time you were actually present at the event.',
  },
  {
    id: 'venue',
    question: 'Where does NEXUS take place?',
    answer: `All events are held at ${siteConfig.institution}, ${siteConfig.campus}. Each event card lists its venue.`,
  },
  {
    id: 'olympics',
    question: 'What is the NEXUS Olympics?',
    answer:
      'A two-day team competition. Day 1, The Reel Rush (25 November), tests your movie and music knowledge. Day 2, The Mind Games (26 November), is about logic and AI-powered creativity. Teams of exactly 4 can enter one day or both, and each day has three events.',
  },
  {
    id: 'contact',
    question: 'Who do I contact with questions?',
    answer: `Message ${siteConfig.socials.instagramHandle} on Instagram. Each event also lists its student coordinators.`,
  },
];
