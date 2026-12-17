export interface NavItem {
  href: string;
  label: string;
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
  /** YouTube video ID. When set, the video is embedded in place of the audio preview. */
  youtubeId?: string;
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
};

export const NAV_ITEMS: NavItem[] = [
  { href: "/#about", label: "About" },
  { href: "/#vision-mission", label: "Vision & Mission" },
  { href: "/#teen-voices", label: "Teen Voices" },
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

export const PODCAST_EPISODES: PodcastEpisode[] = [
  {
    number: "01",
    title: "Challenging Stereotypes & Creating Change",
    listTitle: "Challenging Stereotypes & Creating Change",
    guest: "Priya Varadarajan",
    field: "CEO, Durga India",
    date: "Nov 2026",
    duration: "22 min",
    description:
      "For our debut conversation, we're joined by Priya Varadarajan, Chief Executive Officer of Durga India. Together, we explore perspectives around women, social change and challenging the stereotypes that shape our society.",
    audioUrl: "",
    spotifyUrl: "https://open.spotify.com/episode/3lCMfbT5ttqfVh40dJdChD",
    appleUrl: "#apple-podcasts-placeholder",
    youtubeUrl: "https://www.youtube.com/watch?v=isRqsuQ8z5w",
    youtubeId: "isRqsuQ8z5w",
  },
];

/** Newest episode that has actually been published (list is newest-first). */
export const LATEST_EPISODE_NUMBER = (
  PODCAST_EPISODES.find((ep) => ep.youtubeId || ep.audioUrl) ?? PODCAST_EPISODES[0]
).number;

/** While false, the Teen Voices callout shows "Coming soon" instead of the "Share yours" button. */
export const TEEN_VOICES_READY: boolean = false;

/** While false, the Workbook section shows "Coming soon" instead of the downloads below. */
export const WORKBOOK_READY: boolean = false;

export const WORKBOOK_RESOURCES: WorkbookResource[] = [
  {
    type: "WORKBOOK",
    title: "The UNBOXED Workbook",
    description:
      "A full guided journey: spot stereotypes, question them, define your own path.",
    meta: "Printable PDF",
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
