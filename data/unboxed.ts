export interface NavItem {
  href: string;
  label: string;
}

export interface PersonProfile {
  id: "engineer" | "athlete" | "entrepreneur" | "scientist";
  name: string;
  field: string;
  accent: "terracotta" | "marigold" | "sage" | "plum";
  summary: string;
  boxHanded: string;
  steppedBeyond: string;
  quote: string;
  relatedEpisode: string;
}

export interface PodcastEpisode {
  number: string;
  title: string;
  listTitle: string;
  guest: string;
  field: string;
  date: string;
  duration: string;
  description: string;
  audioUrl: string;
  spotifyUrl: string;
  appleUrl: string;
  youtubeUrl: string;
}

export interface TeenVoice {
  id: string;
  topic: string;
  meta: string;
  text: string;
  isUser?: boolean;
}

export interface WorkbookResource {
  type: string;
  title: string;
  description: string;
  meta: string;
  href: string;
  downloadName: string;
  featured?: boolean;
}

export interface CommunityPillar {
  id: "schools" | "drives" | "resources";
  title: string;
  description: string;
}

export const SITE_CONFIG = {
  brand: "UNBOXED",
  tagline: "Question the box. Step beyond it.",
  instagramHandle: "@your_handle",
  instagramUrl: "https://instagram.com/your_handle",
  email: "hello@your-email.com",
};

export const NAV_ITEMS: NavItem[] = [
  { href: "/#about", label: "About" },
  { href: "/#vision-mission", label: "Vision & Mission" },
  { href: "/#breaking-the-box", label: "Breaking the Box" },
  { href: "/blog", label: "Blog" },
  { href: "/#podcast", label: "Podcast" },
  { href: "/#workbook", label: "Workbook" },
  { href: "/#community", label: "Community" },
];

export const HERO_RIBBON_ITEMS = [
  "Question the box",
  "Youth-led conversations",
  "People who stepped out",
  "Anonymous teen voices",
  "Free classroom workbooks",
];

export const PEOPLE_PROFILES: PersonProfile[] = [
  {
    id: "engineer",
    name: "Name Surname",
    field: "Engineer",
    accent: "terracotta",
    summary:
      "One-line story of the expectation they faced and how they moved past it.",
    boxHanded:
      "[Placeholder: Describe the expectation or stereotype they heard growing up — e.g., being told engineering rooms weren't built for them, or being underestimated on their first technical team.]",
    steppedBeyond:
      "[Placeholder: Share how they questioned that expectation, what kept them going, and the work they lead today as an engineer.]",
    quote:
      "\"[Placeholder quote from this guest about questioning the box and building their own path.]\"",
    relatedEpisode: "03",
  },
  {
    id: "athlete",
    name: "Name Surname",
    field: "Athlete",
    accent: "marigold",
    summary:
      "One-line story of the expectation they faced and how they moved past it.",
    boxHanded:
      "[Placeholder: Describe the expectation around strength, appearance, or which sports young people are 'supposed' to play.]",
    steppedBeyond:
      "[Placeholder: Share how they claimed space on the field/court/track and redefined what athletic confidence looks like.]",
    quote:
      "\"[Placeholder quote from this athlete about backing themselves when others doubted them.]\"",
    relatedEpisode: "02",
  },
  {
    id: "entrepreneur",
    name: "Name Surname",
    field: "Entrepreneur",
    accent: "sage",
    summary:
      "One-line story of the expectation they faced and how they moved past it.",
    boxHanded:
      "[Placeholder: Describe the hesitation or bias they encountered when pitching, leading, or starting something from scratch.]",
    steppedBeyond:
      "[Placeholder: Share how they built their venture on their own terms and what advice they give teenagers with big ideas.]",
    quote:
      "\"[Placeholder quote from this founder about taking risks and owning their voice.]\"",
    relatedEpisode: "01",
  },
  {
    id: "scientist",
    name: "Name Surname",
    field: "Scientist",
    accent: "plum",
    summary:
      "One-line story of the expectation they faced and how they moved past it.",
    boxHanded:
      "[Placeholder: Describe the subtle messages about who belongs in labs, research, or STEM leadership.]",
    steppedBeyond:
      "[Placeholder: Share the curiosity that drove them forward and the discoveries or mentorship they champion today.]",
    quote:
      "\"[Placeholder quote from this scientist about staying curious beyond anyone's labels.]\"",
    relatedEpisode: "03",
  },
];

export const PODCAST_EPISODES: PodcastEpisode[] = [
  {
    number: "03",
    title: "Latest episode title",
    listTitle: "Episode title",
    guest: "Guest name",
    field: "Field.",
    date: "Date",
    duration: "32 min",
    description:
      "[Placeholder episode notes: Add a 2-sentence summary of what you and your guest unpacked in Episode 03, including one stereotype they challenged.]",
    audioUrl: "",
    spotifyUrl: "#spotify-placeholder",
    appleUrl: "#apple-podcasts-placeholder",
    youtubeUrl: "#youtube-placeholder",
  },
  {
    number: "02",
    title: "Episode title",
    listTitle: "Episode title",
    guest: "Guest",
    field: "Field.",
    date: "Date",
    duration: "28 min",
    description:
      "[Placeholder episode notes: Summarize the conversation in Episode 02 — the turning point, honest challenges, and advice for young listeners.]",
    audioUrl: "",
    spotifyUrl: "#spotify-placeholder",
    appleUrl: "#apple-podcasts-placeholder",
    youtubeUrl: "#youtube-placeholder",
  },
  {
    number: "01",
    title: "Episode title",
    listTitle: "Episode title",
    guest: "Guest",
    field: "Field.",
    date: "Date",
    duration: "25 min",
    description:
      "[Placeholder episode notes: Summarize Episode 01 — why this guest was first on UNBOXED and what stepping beyond expectations meant to them.]",
    audioUrl: "",
    spotifyUrl: "#spotify-placeholder",
    appleUrl: "#apple-podcasts-placeholder",
    youtubeUrl: "#youtube-placeholder",
  },
];

export const INITIAL_TEEN_VOICES: TeenVoice[] = [
  {
    id: "seed-1",
    topic: "School & Subjects",
    meta: "Anonymous · 16",
    text: "[Placeholder teen voice: \"I held back from joining the robotics club in 9th grade because everyone acted like it wasn't for girls. Glad I walked in anyway.\"]",
  },
  {
    id: "seed-2",
    topic: "Feelings & Expectations",
    meta: "Anonymous · 15",
    text: "[Placeholder teen voice: \"Boys get boxed in too — anytime I talk about wanting to do design or writing instead of 'tough' things, people raise an eyebrow.\"]",
  },
  {
    id: "seed-3",
    topic: "Sports & Appearance",
    meta: "Anonymous · 17",
    text: "[Placeholder teen voice: \"Hearing people say they felt awkward starting out made me realize confidence isn't something you're born with—you build it.\"]",
  },
];

export const WORKBOOK_RESOURCES: WorkbookResource[] = [
  {
    type: "WORKBOOK",
    title: "The UNBOXED Workbook",
    description:
      "A full guided journey: spot stereotypes, question them, define your own path.",
    meta: "Printable PDF · Replace file in public/downloads/",
    href: "/downloads/unboxed-workbook.pdf",
    downloadName: "The-UNBOXED-Workbook.pdf",
    featured: true,
  },
  {
    type: "WORKSHEET",
    title: "Spot the Stereotype",
    description:
      "Short activity to notice expectations in media, school and everyday life.",
    meta: "Printable PDF",
    href: "/downloads/spot-the-stereotype.pdf",
    downloadName: "Spot-the-Stereotype-Worksheet.pdf",
  },
  {
    type: "WORKSHEET",
    title: "My Own Box",
    description:
      "Reflect on the expectations you have felt, and which ones you choose to keep.",
    meta: "Printable PDF",
    href: "/downloads/my-own-box.pdf",
    downloadName: "My-Own-Box-Worksheet.pdf",
  },
  {
    type: "DISCUSSION GUIDE",
    title: "Talk It Out",
    description:
      "Conversation prompts for groups, linked to each podcast episode.",
    meta: "Printable PDF",
    href: "/downloads/talk-it-out-guide.pdf",
    downloadName: "Talk-It-Out-Discussion-Guide.pdf",
  },
];

export const COMMUNITY_PILLARS: CommunityPillar[] = [
  {
    id: "schools",
    title: "School sessions",
    description:
      "Workshops using the workbook to start honest conversations among students.",
  },
  {
    id: "drives",
    title: "Community drives",
    description:
      "Events and outreach that connect young people with inspiring mentors.",
  },
  {
    id: "resources",
    title: "Resource sharing",
    description:
      "Free workbooks and worksheets for classrooms, NGOs and youth groups.",
  },
];
