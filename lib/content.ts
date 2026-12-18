/** All site copy. Layout code only renders what lives here. */

export const site = {
  name: "Da'at Elohim",
  tagline: "Growing in Faith, Knowledge and Leadership, Together.",
  description:
    "Da'at Elohim is a Ghana-based community for growth in faith, scholarship, leadership and service.",
  location: "Ghana",
  email: "hello@daatelohim.org",
  phone: "+233 30 000 0000",
  address: ["Accra, Ghana", "Community Office, Street 12", "PO Box 1234, Accra"],
};

export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

export const nav: NavItem[] = [
  {
    label: "Home",
    href: "/",
    children: [
      { label: "Our Church", href: "/" },
      { label: "Our Mission", href: "/mission" },
      { label: "Plan a Visit", href: "/visit" },
      { label: "Leadership", href: "/leadership" },
    ],
  },
  {
    label: "Pages",
    href: "/about",
    children: [
      { label: "Who We Are", href: "/about" },
      { label: "Our Focus", href: "/about#focus" },
      { label: "Events", href: "/events" },
      { label: "FAQs", href: "/faqs" },
    ],
  },
  {
    label: "Programmes",
    href: "/programmes",
    children: [
      { label: "Weekly Discussions", href: "/programmes#discussions" },
      { label: "Leadership Training", href: "/programmes#leadership" },
      { label: "Resource Library", href: "/programmes#library" },
    ],
  },
  { label: "Journal", href: "/journal" },
  { label: "Giving", href: "/giving" },
  { label: "Contact", href: "/contact" },
];

export const heroSlides = [
  { image: "/images/hero-1.jpg", sub: "A community in Ghana", title: "Growing in Faith, Knowledge and Leadership, Together." },
  { image: "/images/hero-2.jpg", sub: "Faith · Scholarship · Service", title: "A Place to Ask Questions and Find Your Purpose." },
  { image: "/images/hero-3.jpg", sub: "Welcome to Da'at Elohim", title: "Come Learn, Grow and Serve With Us." },
];

export const focusAreas = [
  { title: "Spirituality", body: "Reflection and conversation that deepen faith and its place in everyday life." },
  { title: "Academics", body: "Thoughtful engagement with ideas, scholarship and learning across disciplines." },
  { title: "Leadership", body: "Training that prepares members to lead with integrity in every sphere." },
  { title: "Social development", body: "Conversations and initiatives on the issues that shape our communities." },
];

export const offerings = [
  {
    title: "Weekly Discussions",
    image: "/images/service-1.jpg",
    body: "Conversations on faith, learning and life, open to every member of the community.",
    href: "/programmes#discussions",
  },
  {
    title: "Leadership Training",
    image: "/images/service-2.jpg",
    body: "A cohort-based journey that equips a new generation to lead with conviction.",
    href: "/programmes#leadership",
  },
  {
    title: "Community & Service",
    image: "/images/service-3.jpg",
    body: "Engagements and initiatives that turn what we learn into service to others.",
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
];

export const interests = [
  { value: "leadership", label: "Leadership" },
  { value: "spirituality", label: "Spirituality" },
  { value: "academics", label: "Academics" },
  { value: "social_development", label: "Social development" },
  { value: "careers", label: "Careers and personal development" },
] as const;

export const events = [
  { day: "07", month: "Jan", title: "Weekly Discussion: Faith in Public Life", time: "6:30 PM", place: "Online · WhatsApp & Channel", image: "/images/service-1.jpg", body: "We open the year with a conversation on how conviction shapes public life, policy and the way we show up in our communities." },
  { day: "21", month: "Jan", title: "Leadership Cohort — Orientation", time: "10:00 AM", place: "Accra & Online", image: "/images/service-2.jpg", body: "New members of the leadership cohort meet for the first time, set intentions and begin the journey together." },
  { day: "11", month: "Feb", title: "Scholarship & Society Talk", time: "5:00 PM", place: "Online", image: "/images/service-3.jpg", body: "A guest speaker explores what it means to pursue excellent scholarship while remaining rooted in service." },
  { day: "04", month: "Mar", title: "Community Service Day", time: "9:00 AM", place: "Accra", image: "/images/post-8.jpg", body: "A day of practical service as we put our conversations into action in the neighbourhoods we call home." },
];

export type Post = {
  slug: string;
  title: string;
  category: string;
  date: string;
  image: string;
  excerpt: string;
  body: string[];
};

export const posts: Post[] = [
  {
    slug: "a-community-built-on-questions",
    title: "A Community Built on Questions",
    category: "Articles",
    date: "April 25, 2026",
    image: "/images/post-4.jpg",
    excerpt: "Why asking honest questions is one of the most faithful things a community can do.",
    body: [
      "Every strong community begins with a question. Ours began with a simple one: how do we grow together in faith, in knowledge and in the habits of leadership that our communities urgently need?",
      "Week after week, members brought their questions — about scripture, about scholarship, about the pressures of everyday life in Ghana. We discovered that the questions we were afraid to ask were the very ones that brought us closer.",
      "Da'at Elohim is not a place where doubt is hidden. It is a place where curiosity is welcomed, where conviction is tested and where learning is shared freely. That is the kind of community we are building.",
    ],
  },
  {
    slug: "the-lifeway-from-ignorance-to-loving-god",
    title: "The Lifeway from Ignorance to Loving God",
    category: "Faith",
    date: "April 18, 2026",
    image: "/images/post-5.jpg",
    excerpt: "Knowledge changes us when it becomes love in action, not information we merely store.",
    body: [
      "The name Da'at Elohim means the knowledge of God. Yet knowledge in our tradition is never only information. It is a relationship that changes how we think, how we live and how we treat one another.",
      "We pursue understanding so that our faith becomes more honest, our service more effective and our leadership more humble. The journey from not knowing to loving is the journey of a lifetime.",
    ],
  },
  {
    slug: "how-prayer-and-reflection-help-us-overcome",
    title: "How Prayer and Reflection Help Us Overcome",
    category: "Spirituality",
    date: "April 12, 2026",
    image: "/images/post-6.jpg",
    excerpt: "Quiet habits of the heart can carry us through the noisiest seasons of life.",
    body: [
      "In a busy city, silence is a discipline. Members of our community speak honestly about the pressures of work, study and family, and about the practices that keep them steady.",
      "Prayer and reflection do not remove difficulty. They give us a way to meet it with clarity, to ask for help and to notice the grace that was there all along.",
    ],
  },
  {
    slug: "in-community-we-learn-to-give-and-receive",
    title: "In Community We Learn to Give and Receive",
    category: "Community",
    date: "April 4, 2026",
    image: "/images/post-7.jpg",
    excerpt: "The most valuable things we share are not things at all.",
    body: [
      "A community is measured by what its members are willing to give — time, attention, encouragement — and by how gracefully they receive the same from others.",
      "Our weekly discussions are built on that exchange. Someone asks, someone listens, someone offers a perspective, and everyone leaves with a little more than they came with.",
    ],
  },
  {
    slug: "a-living-example-of-hope-and-faithfulness",
    title: "A Living Example of Hope and Faithfulness",
    category: "Testimony",
    date: "March 28, 2026",
    image: "/images/post-8.jpg",
    excerpt: "One member's journey through study, service and leadership.",
    body: [
      "When she first joined a weekly discussion, she came mostly to listen. A few months later she was facilitating a session of her own — and today she mentors new members in our leadership cohort.",
      "Her story is one of many. It reminds us that growth is gradual, that community makes room for each stage, and that hope is often passed from one person to another.",
    ],
  },
];

export const testimonials = [
  {
    quote:
      "Da'at Elohim gave me a place to ask the questions I had carried for years. I found not judgement, but people willing to think with me and walk with me.",
    name: "Ama Serwaa",
    role: "Accra",
    avatar: "/images/avatar.png",
  },
  {
    quote:
      "The leadership training changed how I see my role at work and in my neighbourhood. I learned that leadership is service before it is a title.",
    name: "Kwame Mensah",
    role: "Kumasi",
    avatar: "/images/avatar.png",
  },
  {
    quote:
      "What feels like a small weekly conversation has become the most consistent source of learning and friendship in my life.",
    name: "Fatima Alhassan",
    role: "Tamale",
    avatar: "/images/avatar.png",
  },
];

export const worship = {
  label: "Now playing",
  title: "A Heart of Service",
  description: "Voices from the community",
  cover: "/images/worship.jpg",
  audio: "/images/sample-melody.mp3",
};

export const causes = [
  { title: "Equip a leader", raised: "72%", goal: "GH₵ 12,000", image: "/images/service-2.jpg", body: "Sponsor a place in our leadership training programme for a member who cannot afford it." },
  { title: "Keep the conversations going", raised: "48%", goal: "GH₵ 8,000", image: "/images/service-1.jpg", body: "Help us host weekly discussions, guests and venues so the learning stays open to all." },
  { title: "Serve our neighbourhoods", raised: "31%", goal: "GH₵ 20,000", image: "/images/service-3.jpg", body: "Support community service days led by members across Ghana." },
];

export const leaders = [
  { name: "Daniel Osei", role: "Coordinator", initials: "DO" },
  { name: "Ruth Adeyemi", role: "Programmes Lead", initials: "RA" },
  { name: "Samuel Boateng", role: "Community Lead", initials: "SB" },
  { name: "Grace Mensah", role: "Outreach Lead", initials: "GM" },
];

export const faqs = [
  { q: "Who can join Da'at Elohim?", a: "Anyone with a sincere interest in growing in faith, knowledge and leadership. Membership is free, and our discussions are open to newcomers." },
  { q: "Do I need to be in Accra to take part?", a: "No. Most of our conversations happen online through WhatsApp and our channel, with occasional in-person engagements in Ghana." },
  { q: "What happens in a weekly discussion?", a: "We gather around a question or topic, hear a short contribution and then discuss together. You can listen, contribute or simply be present." },
  { q: "How does the leadership programme work?", a: "It is a cohort-based programme running for about one month. Applications open before each new cohort and places are limited." },
  { q: "Will I receive emails or messages?", a: "Members hear first about programmes, engagements and opportunities. You can opt out at any time, and we never share your details." },
  { q: "How do I support the work?", a: "You can join the community, volunteer at an engagement or give through our giving page. Every contribution helps keep our resources open to all." },
];
