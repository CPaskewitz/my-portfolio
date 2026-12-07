/**
 * Corvian Labs "uplink" section. Mirrors corvianlabs.com (app/data/services.ts there);
 * update both together.
 */

export const corvian = {
  name: 'Corvian Labs',
  url: 'https://www.corvianlabs.com',
  contactUrl: 'https://www.corvianlabs.com/contact',
  mark: '/corvian/corvianlabs-mark-white-160.png',
  raven: '/corvian/raven-still.webp',
  backdrop: '/corvian/backdrop.webp',
  backdropMobile: '/corvian/backdrop-mobile.webp',
  // Matches the corvianlabs.com home hero (Dec 2026); the accent is set in italic teal.
  taglineLead: 'Websites and software that help small businesses, clinics and non-profits',
  taglineAccent: 'do more with less',
  intro:
    'More enquiries, bookings and donations. Less time on phone calls, paperwork and admin. Corvian Labs is my one-person web design and development studio in Cambridge, Ontario, serving Kitchener-Waterloo, Guelph and clients across Ontario, Canada and the US.',
  nameNote: 'The name comes from the crow: intelligence, adaptability and problem-solving.',
} as const;

export interface CorvianService {
  slug: string;
  name: string;
  short: string;
}

export const corvianServices: CorvianService[] = [
  { slug: 'websites', name: 'Websites that bring in customers', short: 'A website that shows up on Google, looks great on phones and turns visitors into enquiries, bookings and donations.' },
  { slug: 'web-apps', name: 'Online booking & custom software', short: 'Online booking, customer portals and admin tools that replace the phone calls, spreadsheets and paperwork.' },
  { slug: 'chatbots', name: 'AI help chat for your website', short: 'A help chat that answers your visitors’ questions 24/7 from your own information, so fewer calls and emails reach your team.' },
  { slug: 'blog', name: 'A blog that brings customers to you', short: 'Done-for-you posts that answer what your customers search for, in your voice. I write them; you approve them.' },
  { slug: 'consulting', name: 'Advice on your website & software', short: 'A review of the software you already pay for: quick wins, what to keep, and what you can stop paying for.' },
  { slug: 'care-plans', name: 'Website care plans', short: 'Updates, backups and small changes every month, so you never have to think about your website.' },
];

/** Who Corvian Labs works with. Mirrors corvianlabs.com app/data/audiences.ts. */
export interface CorvianAudience {
  slug: string;
  name: string;
  examples: string;
  howIHelp: string;
}

export const corvianAudiences: CorvianAudience[] = [
  {
    slug: 'small-businesses',
    name: 'Small businesses',
    examples: 'Trades, shops, studios and lesson providers',
    howIHelp: 'A website that brings in enquiries, online booking that runs itself, and a help chat for the questions you get every day.',
  },
  {
    slug: 'clinics',
    name: 'Clinics',
    examples: 'Physio, chiropractic, dental, wellness and vet clinics',
    howIHelp: 'Online booking that frees up the front desk, clear service pages, and a site that helps you meet Ontario’s accessibility law (AODA).',
  },
  {
    slug: 'non-profits',
    name: 'Non-profits',
    examples: 'Charities, animal shelters and community groups',
    howIHelp: 'A website that turns visitors into volunteers, donors and adopters, and software reviews that cut costs for small teams.',
  },
];

export const corvianPrinciples: string[] = [
  'One person, start to finish',
  'Fixed price up front',
  'Live in weeks, not months',
  'You own everything',
];
