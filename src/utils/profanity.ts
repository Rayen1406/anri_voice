/**
 * Lightweight multilingual profanity filter for English, French, Modern
 * Standard Arabic, and Tunisian derja (both Arabic script and Arabizi/Latin
 * with numbers). It is intentionally simple and conservative — extend the word
 * lists below as needed. It is a deterrent, not a guarantee.
 */

// --- word lists (lowercase) ---------------------------------------------

const EN = [
  "fuck", "fucker", "motherfucker", "shit", "bullshit", "bitch", "asshole",
  "cunt", "dick", "prick", "bastard", "slut", "whore", "pussy", "cock",
  "faggot", "nigger", "nigga", "retard", "wanker", "twat",
];

const FR = [
  "merde", "putain", "pute", "connard", "connasse", "salope", "salaud",
  "encule", "enculer", "encules", "nique", "niquer", "bite", "couille",
  "couilles", "batard", "batarde", "tapette", "chatte", "foutre", "ntm", "fdp",
];

const AR = [
  "خرا", "خراء", "كس", "كسم", "كسمك", "طيز", "زب", "زبي", "زبر", "عرص",
  "شرموط", "شرموطة", "قحبة", "قحبه", "نيك", "منيوك", "منيوكة", "خول", "لعنة",
  "متناك", "متناكة", "كلبة", "وسخ",
];

// Tunisian derja — Arabic script + Arabizi (Latin with 3/7/9/5/2 …)
const TN = [
  "زبور", "تفرمخ", "مصخ", "سرم", "سرمة", "نعل", "يلعن", "منيك", "قحبه",
  "9a7ba", "9a7be", "9a7b", "9ahba", "kahba", "3ars", "3arss", "3arsa",
  "nik", "nayek", "nayak", "manyouk", "manyuk", "manyek", "zabbi", "zebbi",
  "zabour", "kosom", "kosomek", "kos", "5ra", "khra", "5ara",
  "tfarmakh", "sormet", "sormtek", "n3al", "yal3an", "wesekh", "7ayawen",
];

const WORDS = new Set([...EN, ...FR, ...AR, ...TN]);

// Unambiguous substrings that should match even inside longer tokens.
const SUBSTRINGS = [
  "fuck", "shit", "merde", "putain", "connard", "encule", "salope",
  "شرموط", "قحب", "زبي", "منيوك", "9a7b", "9ahb", "kahba", "manyou", "manyu",
];

// --- normalisation -------------------------------------------------------

function normalize(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "") // latin diacritics
    .replace(/[ؐ-ًؚ-ٰٟـ]/g, "") // arabic marks + tatweel
    .replace(/[أإآ]/g, "ا") // أإآ -> ا
    .replace(/ى/g, "ي") // ى -> ي
    .replace(/ة/g, "ه") // ة -> ه
    .replace(/(.)\1{2,}/g, "$1$1"); // collapse 3+ repeats -> 2
}

function tokens(input: string): string[] {
  return normalize(input)
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean);
}

// --- public API ----------------------------------------------------------

/** True if the text appears to contain profanity in any supported language. */
export function containsProfanity(text: string): boolean {
  if (!text) return false;
  for (const tok of tokens(text)) {
    if (WORDS.has(tok)) return true;
  }
  const joined = normalize(text).replace(/\s+/g, "");
  const collapsed = joined.replace(/(.)\1+/g, "$1"); // catches "fuuuuck"
  return SUBSTRINGS.some(
    (bad) => joined.includes(bad) || collapsed.includes(bad),
  );
}
