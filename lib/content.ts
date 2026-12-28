/**
 * All website copy lives here so it can be edited without touching layout code.
 * Items marked CONFIRM are drafts written from the digitisation proposal and
 * should be checked by the executive body before launch.
 */

export const site = {
  name: "Da'at Elohim",
  // CONFIRM: tagline
  tagline: "Growing in faith, knowledge and leadership, together.",
  description:
    "Da'at Elohim is a Ghana-based community for growth in faith, scholarship, leadership and service.",
  location: "Ghana",
  /**
   * Cover photo shown framed on the right of the home page hero (portrait
   * orientation works best). Put the file in public/images/
   * (for example public/images/hero.jpg) and set this to "/images/hero.jpg".
   * While it is null, the hero shows only the programme card there.
   */
  heroImage: "/images/hero.jpg" as string | null,
};

export const nav = [
  { href: "/about", label: "About" },
  { href: "/leadership", label: "Leadership" },
  { href: "/programmes", label: "Programmes" },
  { href: "/contact", label: "Contact" },
];

export type Person = {
  name: string;
  role: string;
  photo: string | null; // path under public/, or null to show initials
  linkedin?: string;
};

export const lead = {
  name: "Osman Sani Mohammed",
  role: "Founder & CEO",
  photo: "/team/osman-sani-mohammed.jpg",
  linkedin: "https://www.linkedin.com/in/osman-sani-mohammed-7b5600260/",
  bio: [
    "Osman Sani Mohammed is a leadership coach and the founder of Da'at Elohim. He leads the organisation's vision of growing young people in faith, knowledge and leadership.",
    "Alongside his medical studies at the University for Development Studies, he serves as President of CMF, Ghana Coordinator for TSW and Team Lead of T&S Scholars. He is a KSP alumnus, a Creative Genius Award winner, and a sought-after speaker and MC.",
  ],
  highlights: [
    "Leadership coach",
    "Creative Genius Award winner",
    "Team Lead, T&S Scholars",
    "TSW Ghana Coordinator",
    "CMF President",
    "Speaker & MC",
  ],
};

// Executives without fixed portfolios yet, so each is listed as "Executive".
export const executives: Person[] = [
  {
    name: "Salamatu Osman",
    role: "Executive",
    photo: "/team/salamatu-osman.jpg",
    linkedin: "https://www.linkedin.com/in/salamatu-osman-976b0b375/",
  },
  {
    name: "Ebenezer Abule",
    role: "Executive",
    photo: "/team/ebenezer-abule.jpg",
    linkedin: "https://www.linkedin.com/in/ebenezer-abule-845640337/",
  },
  {
    name: "Brenda Atamina",
    role: "Executive",
    photo: "/team/brenda-atamina.jpg",
    linkedin: "https://www.linkedin.com/in/brenda-atamina-695105349/",
  },
  // Photo to follow
  { name: "Priscilla Atudiwe Atujona", role: "Executive", photo: null },
  // CONFIRM: preferred form of name (LinkedIn: "Akisichab (Atuasiba) Sarafina")
  { name: "Sarafina Akisichab", role: "Executive", photo: "/team/sarafina-akisichab.jpg" },
  { name: "Edwin Gyasi Owusu", role: "Executive", photo: "/team/edwin-gyasi-owusu.jpg" },
];

export const focusAreas = [
  {
    title: "Spirituality",
    body: "Reflection and conversation that deepen faith and its place in everyday life.",
  },
  {
    title: "Academics",
    body: "Thoughtful engagement with ideas, scholarship and learning across disciplines.",
  },
  {
    title: "Leadership",
    body: "Training that prepares members to lead with integrity in every sphere.",
  },
  {
    title: "Social development",
    body: "Conversations and initiatives on the issues that shape our communities.",
  },
];

export const offerings = [
  {
    title: "Weekly discussions",
    body: "Regular engagements on religious, academic, social and developmental topics, open to the whole community.",
    href: "/programmes#discussions",
  },
  {
    title: "Leadership Training Programme",
    body: "A cohort-based programme, delivered over about one month, that develops the next generation of leaders.",
    href: "/programmes#leadership",
  },
  {
    title: "A growing community",
    body: "Members connect across our WhatsApp groups and channel, and meet through engagements and events.",
    href: "/join",
  },
];

export const stats = [
  { value: "3", label: "Community groups" },
  { value: "1,000+", label: "Channel followers" },
  { value: "1 month", label: "Leadership cohort" },
];

export const story = [
  "Da'at Elohim began as a WhatsApp community, gathering members each week to discuss religious, academic, social and developmental questions.",
  "That conversation has grown into an organisation: a community spread across several groups and a channel, recurring intellectual and social engagements, and a cohort-based leadership training programme.",
  // CONFIRM: founding year, founders and any milestones worth naming
];

export const interests = [
  { value: "leadership", label: "Leadership" },
  { value: "spirituality", label: "Spirituality" },
  { value: "academics", label: "Academics" },
  { value: "social_development", label: "Social development" },
  { value: "careers", label: "Careers and personal development" },
] as const;
