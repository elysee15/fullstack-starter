import type { AppLocale } from "@starter/i18n";
import type { Messages } from "@starter/i18n/messages";

declare module "use-intl" {
  interface AppConfig {
    Locale: AppLocale;
    Messages: Messages;
  }
}
