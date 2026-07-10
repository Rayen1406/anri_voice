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

/** Max upload size per file, in megabytes. Keep this in sync with the bucket's
 *  file_size_limit in migration 0003 and your Supabase global upload limit. */
export const MEDIA_MAX_MB = 500;

/** Fixed list of sessions people can upload media to. Each session runs six
 *  days; the label is "Session N" (i18n key `sessions.label`) and the date
 *  range is shown beneath it. Edit this array to change the schedule. */
export const SESSIONS = [
  { id: "session-1", number: 1, start: "2026-07-06", end: "2026-07-11" },
  { id: "session-2", number: 2, start: "2026-07-12", end: "2026-07-17" },
  { id: "session-3", number: 3, start: "2026-07-18", end: "2026-07-23" },
  { id: "session-4", number: 4, start: "2026-07-24", end: "2026-07-29" },
  { id: "session-5", number: 5, start: "2026-07-30", end: "2026-08-04" },
  { id: "session-6", number: 6, start: "2026-08-05", end: "2026-08-10" },
  { id: "session-7", number: 7, start: "2026-08-11", end: "2026-08-16" },
  { id: "session-8", number: 8, start: "2026-08-17", end: "2026-08-22" },
] as const;

export type SessionId = (typeof SESSIONS)[number]["id"];
export type Session = (typeof SESSIONS)[number];

/** A session unlocks at 00:00 on its start date. Locked sessions can't be
 *  opened or uploaded to until then. */
export function isSessionUnlocked(
  session: Pick<Session, "start">,
  now: Date = new Date(),
): boolean {
  const start = new Date(`${session.start}T00:00:00`);
  return now.getTime() >= start.getTime();
}
