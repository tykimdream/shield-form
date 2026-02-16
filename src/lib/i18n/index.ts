export type Locale = "en" | "ko" | "zh";

export function detectLocale(): Locale {
  if (typeof document !== "undefined") {
    const match = document.cookie.match(/vf-locale=(en|ko|zh)/);
    if (match) return match[1] as Locale;
  }

  if (typeof navigator !== "undefined") {
    const lang = navigator.language.toLowerCase();
    if (lang.startsWith("ko")) return "ko";
    if (lang.startsWith("zh")) return "zh";
  }

  return "en";
}

export function saveLocale(locale: Locale) {
  document.cookie = `vf-locale=${locale};path=/;max-age=${365 * 24 * 60 * 60}`;
}
