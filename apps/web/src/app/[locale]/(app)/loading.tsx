import { useTranslations } from "next-intl";

// Kept inside (app): one level up, it would stream a 200 before the catch-all can answer 404.
export default function LocaleLoading() {
  const t = useTranslations("common");
  return (
    <div aria-busy="true" className="flex w-full flex-1 flex-col gap-3">
      <span className="sr-only">{t("loading")}</span>
      <div className="h-8 w-1/3 animate-pulse rounded-md bg-muted" />
      <div className="h-4 w-2/3 animate-pulse rounded-md bg-muted" />
      <div className="h-4 w-1/2 animate-pulse rounded-md bg-muted" />
    </div>
  );
}
