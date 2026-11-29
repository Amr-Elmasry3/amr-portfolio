import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  // A list of all locales that are supported
  locales: ["en", "ar"],

  // Used when no locale matches
  defaultLocale: "en",

  // Always land on the default locale (English) instead of
  // guessing from the visitor's browser language
  localeDetection: false,
});
