import { labels } from "./ui";
const defaultLang = "es";

export function useTranslations(lang: keyof typeof labels) {
  return function translate(key: keyof (typeof labels)[typeof defaultLang]) {
    return labels[lang][key] || labels[defaultLang][key];
  };
}

export function getLang(locale: string | undefined): keyof typeof labels {
  return locale === "en" ? "en" : "es";
}
