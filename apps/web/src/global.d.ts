import type { AppLocale } from "@starter/i18n";
import type { Messages } from "@starter/i18n/messages";

declare module "next-intl" {
  interface AppConfig {
    Locale: AppLocale;
    Messages: Messages;
  }
}
