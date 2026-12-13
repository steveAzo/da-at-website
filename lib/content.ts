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
};

export const nav = [
  { href: "/about", label: "About" },
  { href: "/programmes", label: "Programmes" },
  { href: "/contact", label: "Contact" },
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
