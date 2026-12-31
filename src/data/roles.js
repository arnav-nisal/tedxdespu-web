export const ROLES = [
  {
    slug: 'curation',
    title: 'Curation & Speaker Experience Head',
    description:
      'Speaker sourcing (50/50 campus & Pune), talk coaching, fact-checking, and rehearsals.',
    teamSize: 'Leads 2–3 members',
  },
  {
    slug: 'operations',
    title: 'Event Operations & Logistics Head',
    description:
      'Auditorium 100-seat setup, red dot stage build, check-in, guest experience, and contingencies.',
    teamSize: 'Leads 2–3 members',
  },
  {
    slug: 'comms',
    title: 'Communications, Marketing & Design Head',
    description:
      'Brand aesthetics, social media, campus campaigns, print collateral, and web.',
    teamSize: 'Leads 2–3 members',
  },
  {
    slug: 'production',
    title: 'Video, Photography & Production Head',
    description:
      'Stage AV, lighting, multi-cam filming, event photography, and talk editing.',
    teamSize: 'Leads 2–3 members',
  },
  {
    slug: 'finance',
    title: 'Finance & Sponsorships Head',
    description:
      'Budgeting, cash & in-kind sponsor outreach, vendor quotes, and non-profit tracking.',
    teamSize: 'Leads 1–2 members',
  },
];

export const ROLE_BY_SLUG = Object.fromEntries(
  ROLES.map((role) => [role.slug, role])
);

export const YEARS_OF_STUDY = ['FY', 'SY', 'TY', 'Final Year', 'PG'];

export const COMPLIANCE_NOTE =
  'Volunteer-only roles · In-person campus interviews · Per TEDx rules, Organizing Committee members cannot apply to speak on stage.';
