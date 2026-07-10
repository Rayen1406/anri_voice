export const APP_NAME = "ANRI Voice";
export const APP_TAGLINE = "Your anonymous feedback helps us improve.";

export const MESSAGE_MIN = 20;
export const MESSAGE_MAX = 2000;
export const NICKNAME_MAX = 30;

export const FAQ_ITEMS = [
  {
    q: "Is my feedback really anonymous?",
    a: "Yes. We never collect your name, email, IP address or any identifying data. The optional nickname is the only thing tied to a submission, and it is entirely up to you.",
  },
  {
    q: "Who can read my feedback?",
    a: "Only ANRI administrators can view submissions, through a protected dashboard. The database enforces this with row-level security.",
  },
  {
    q: "Can I submit more than once?",
    a: "Absolutely. Share feedback as often as you like — every submission helps us improve.",
  },
  {
    q: "What happens to my feedback?",
    a: "Administrators review trends across ratings and categories to prioritise improvements to training, events, communication and more.",
  },
] as const;

// ---- Sessions & media gallery ----

/** Storage bucket that holds session photos/videos (see migration 0003). */
export const MEDIA_BUCKET = "session-media";

/** Max upload size per file, in megabytes. */
export const MEDIA_MAX_MB = 50;

/** Fixed list of sessions people can upload to. Labels come from i18n
 *  (`sessions.<id>`); edit this array to change the available sessions. */
export const SESSIONS = [
  { id: "orientation", icon: "Compass" },
  { id: "training", icon: "GraduationCap" },
  { id: "workshops", icon: "Wrench" },
  { id: "hackathon", icon: "Code2" },
  { id: "networking", icon: "Users" },
  { id: "closing", icon: "PartyPopper" },
] as const;

export type SessionId = (typeof SESSIONS)[number]["id"];
