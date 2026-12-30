import { defaultLocale, locales } from "@starter/i18n";
import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({ locales, defaultLocale, localePrefix: "as-needed" });
