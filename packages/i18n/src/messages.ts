import en from "../messages/en.json";
import fr from "../messages/fr.json";
import type { AppLocale } from "./index";

export type Messages = typeof fr;
export const messages: Record<AppLocale, Messages> = { fr, en };
