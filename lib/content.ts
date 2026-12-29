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
  { href: "/sessions", label: "Sessions" },
  { href: "/impact", label: "Impact" },
  { href: "/support", label: "Support" },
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
  { name: "Sarafina Akisichab", role: "Executive", photo: "/team/sarafina-akisichab.jpg" },
  { name: "Edwin Gyasi Owusu", role: "Executive", photo: "/team/edwin-gyasi-owusu.jpg" },
  { name: "Esther Karymah", role: "Executive", photo: "/team/esther-karymah.jpg" },
  { name: "Alberta Mbilla", role: "Executive", photo: "/team/alberta-mbilla.jpg" },
  { name: "Jesse Sunnuma Sembie", role: "Executive", photo: "/team/jesse-sunnuma-sembie.jpg" },
  { name: "Amalia Sobiesuo", role: "Executive", photo: "/team/amalia-sobiesuo.jpg" },
  { name: "Stephen Kwaku Azongo", role: "Executive", photo: "/team/stephen-azongo.jpg" },
  { name: "Dagunga Evelyn", role: "Executive", photo: "/team/dagunga-evelyn.jpg" },
];

/**
 * Impact stories and messages. Add real ones only, with the person's permission.
 * The Impact section and page show a "first stories coming soon" state while
 * this list is empty. Example entry:
 * {
 *   quote: "What the programme changed for me, in their own words.",
 *   name: "Full name",
 *   context: "Leadership Training Programme, Cohort 3",
 *   photo: "/impact/full-name.jpg", // optional, file in public/impact/
 *   kind: "story",                   // "story" (from a member) or "message" (to the community)
 * },
 */
export type ImpactStory = {
  quote: string;
  name: string;
  context: string;
  photo?: string;
  kind: "story" | "message";
};

export const impactStories: ImpactStory[] = [];

/** Ways to support Da'at Elohim, shown on the home page and the Support page. */
export const supportWays = [
  {
    title: "Volunteer",
    body: "Give your time and skills: facilitate a session, mentor a cohort, design, write or help run events.",
    action: "Offer to volunteer",
    href: "/contact",
  },
  {
    title: "Partner with us",
    body: "Organisations, churches and institutions can partner on programmes, events and outreach.",
    action: "Start a conversation",
    href: "/contact",
  },
  {
    title: "Give",
    body: "Your gifts help fund leadership training, resources and gatherings. Online giving is coming soon.",
    action: "Ask about giving",
    href: "/contact",
  },
  {
    title: "Spread the word",
    body: "Invite friends who would grow with us, and share our programmes with your networks.",
    action: "Invite someone to join",
    href: "/join",
  },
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

/* ------------------------------------------------------------------ */
/* Sessions: past and upcoming events. Newest last; pages sort them.    */
/* Guest names are spelled as they appear on each flyer.               */
/* ------------------------------------------------------------------ */

export type SessionRole = "Speaker" | "Guest speaker" | "Moderator" | "Host";

export type Session = {
  slug: string;
  title: string;
  subtitle?: string;
  /** ISO date, YYYY-MM-DD */
  date: string;
  time?: string;
  format: "Webinar" | "Seminar" | "Video";
  venue: string;
  partner?: string;
  people: { name: string; role: SessionRole; note?: string }[];
  topics?: string[];
  /** Path under /public, or null when there is no flyer */
  flyer: string | null;
};

export const sessions: Session[] = [
  {
    slug: "art-of-reading",
    title: "Mastering the Art of Reading",
    subtitle: "A tool for growth",
    date: "2026-01-17",
    time: "7:30 PM",
    format: "Webinar",
    venue: "Google Meet",
    people: [
      { name: "Sarafina Akisichab", role: "Guest speaker" },
      { name: "Alberta Mbilla", role: "Moderator" },
    ],
    flyer: "/sessions/art-of-reading.jpg",
  },
  {
    slug: "not-behind-just-undiscovered",
    title: "Not Behind! Just Undiscovered",
    subtitle: "An Independence Day webinar",
    date: "2026-03-07",
    time: "7:00 PM GMT",
    format: "Webinar",
    venue: "Google Meet",
    partner: "GACC Foundation",
    people: [
      { name: "Osman Sani Mohammed", role: "Speaker", note: "Kufuor Scholar, Founder of Da’at Elohim" },
      { name: "Anastesia G.", role: "Speaker", note: "Founder, GACC Foundation" },
      { name: "Nereus M. Gyasi", role: "Speaker", note: "3× Valedictorian, KNUST" },
    ],
    flyer: "/sessions/not-behind-just-undiscovered.jpg",
  },
  {
    slug: "purpose-driven-life",
    title: "Purpose Driven Life",
    date: "2026-03-23",
    time: "7:30 PM",
    format: "Webinar",
    venue: "Google Meet",
    people: [
      { name: "Eld. Dr. Nathaniel Annan", role: "Guest speaker" },
      { name: "Louis Larry", role: "Moderator" },
    ],
    flyer: "/sessions/purpose-driven-life.jpg",
  },
  {
    slug: "the-gold-in-you",
    title: "The Gold in You",
    date: "2026-04-29",
    time: "7:30 PM",
    format: "Webinar",
    venue: "Google Meet",
    people: [
      { name: "Osman Sani Mohammed", role: "Speaker" },
      { name: "Benedicta Sowu", role: "Moderator" },
    ],
    flyer: "/sessions/the-gold-in-you.jpg",
  },
  {
    slug: "beyond-imagining",
    title: "Beyond Imagining",
    subtitle: "Building competence for a competitive world",
    date: "2026-05-09",
    time: "9:00 AM",
    format: "Seminar",
    venue: "BB Waddy, College of Health, Kintampo",
    partner: "Diagnostic Radiographical Technology Students’ Association (DRASTA), COHK",
    people: [
      { name: "Dr. David K. Adu", role: "Speaker", note: "Head of Department, DRASTA" },
      { name: "Dr. William O. Beateng", role: "Speaker", note: "Head of Programmes, DRASTA" },
      { name: "Jeremiah M. Bebelleh", role: "Host", note: "President, DRASTA" },
      { name: "Osman Sani Mohammed", role: "Speaker", note: "Founder, Da’at Elohim" },
      { name: "Edith Newman", role: "Speaker", note: "Founder, Ivysons Help Foundation" },
      { name: "Ebenezer Abule", role: "Speaker", note: "President, Da’at Elohim COHK" },
    ],
    topics: [
      "Future-ready competence",
      "AI and medical imaging",
      "Leadership and personal growth",
      "CV and interview guidance",
      "Scholarship opportunities",
    ],
    flyer: "/sessions/beyond-imagining.jpg",
  },
  {
    slug: "personal-branding",
    title: "Personal Branding",
    date: "2026-07-17",
    time: "5:00 PM GMT",
    format: "Webinar",
    venue: "Google Meet",
    people: [
      { name: "Elizabeth Dansoa O.", role: "Speaker", note: "Oxford alumna, Weidenfeld-Hoffmann Scholar" },
      { name: "Osman Sani Mohammed", role: "Host" },
      { name: "Mary Hanson", role: "Moderator", note: "Public speaker, sickle cell awareness advocate" },
    ],
    flyer: "/sessions/personal-branding.jpg",
  },
  {
    slug: "financial-literacy",
    title: "Financial Literacy",
    date: "2026-08-15",
    time: "7:00 PM GMT",
    format: "Webinar",
    venue: "Google Meet",
    people: [{ name: "Ishmael Kwame Wakpal", role: "Speaker" }],
    topics: ["Thinking better about money", "Managing money wisely", "Building financial freedom", "Stocks and shares"],
    flyer: "/sessions/financial-literacy.jpg",
  },
  {
    slug: "academic-excellence",
    title: "Academic Excellence",
    date: "2026-09-26",
    time: "7:30 PM",
    format: "Webinar",
    venue: "Google Meet",
    people: [
      { name: "Micheal Kweku Kissi Darko", role: "Speaker", note: "Valedictorian, BSc Computer Science, GIMPA" },
      { name: "Stephen Ametordzi", role: "Speaker", note: "Medical student and health advocate" },
      { name: "Priscilla Atudiwe Atujona", role: "Moderator" },
      { name: "Yaro Yenpini Salvation", role: "Moderator" },
    ],
    flyer: "/sessions/academic-excellence.jpg",
  },
  {
    // CONFIRM: title of the video and where it can be watched
    slug: "mental-health",
    title: "Mental Health",
    subtitle: "A video on caring for our minds",
    date: "2026-10-10",
    format: "Video",
    venue: "Online",
    people: [],
    flyer: null,
  },
  {
    slug: "scholarship-blueprint",
    title: "The Scholarship Blueprint",
    subtitle: "The art and strategy of crafting scholarship-winning applications",
    date: "2026-11-21",
    time: "7:30 PM",
    format: "Webinar",
    venue: "Google Meet",
    people: [],
    topics: [
      "Where to start",
      "Scholarships open now",
      "Writing strong essays and applications",
      "Tips to improve your chances",
    ],
    flyer: "/sessions/scholarship-blueprint.jpg",
  },
];
