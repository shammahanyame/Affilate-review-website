// Centralized affiliate link manager.
// Every affiliate URL lives here. Pages redirect via /go/<slug>.
// Add a new program by adding an entry; update URLs in one place.
// All links rendered with rel="sponsored nofollow".

export interface AffiliateLink {
  slug: string;
  name: string;
  program: string; // program/network name
  url: string; // destination URL (with tracking)
  note?: string;
}

export const AFFILIATES: AffiliateLink[] = [
  // Amazon Associates (baseline) — replace tag with real one after approval
  {
    slug: 'amazon-ergo-chair',
    name: 'Ergonomic office chairs on Amazon',
    program: 'Amazon Associates',
    url: 'https://www.amazon.com/s?k=ergonomic+office+chair&tag=REPLACE_ME',
    note: 'Replace tag with real Amazon Associates tag.',
  },
  {
    slug: 'amazon-standing-desk',
    name: 'Standing desks on Amazon',
    program: 'Amazon Associates',
    url: 'https://www.amazon.com/s?k=standing+desk&tag=REPLACE_ME',
    note: 'Replace tag with real Amazon Associates tag.',
  },
  {
    slug: 'amazon-monitor-arm',
    name: 'Monitor arms on Amazon',
    program: 'Amazon Associates',
    url: 'https://www.amazon.com/s?k=monitor+arm&tag=REPLACE_ME',
    note: 'Replace tag with real Amazon Associates tag.',
  },
  // Brand-direct (apply via programs in /ops/AFFILIATE_PROGRAMS.md)
  {
    slug: 'sihoo',
    name: 'Sihoo ergonomic chairs',
    program: 'Sihoo (Impact/Goaffpro)',
    url: 'https://www.sihoo.com/?ref=REPLACE_ME',
    note: 'Replace ref with real affiliate code after approval.',
  },
  {
    slug: 'hbada',
    name: 'HBADA ergonomic chairs',
    program: 'HBADA (Impact)',
    url: 'https://hbada.com/?ref=REPLACE_ME',
    note: 'Replace ref with real affiliate code after approval.',
  },
  {
    slug: 'vivo',
    name: 'VIVO monitor arms and desk mounts',
    program: 'VIVO (in-house)',
    url: 'https://vivo-us.com/?ref=REPLACE_ME',
    note: 'Replace ref with real affiliate code after approval.',
  },
];

export function getAffiliate(slug: string): AffiliateLink | undefined {
  return AFFILIATES.find((a) => a.slug === slug);
}