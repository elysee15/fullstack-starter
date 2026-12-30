"use client";

import type { ErrorInfo } from "next/error";
import { useTranslations } from "next-intl";
import { useEffect } from "react";
import { Button } from "@starter/ui/components/button";
import { logger } from "@/lib/logger";

export default function LocaleError({ error, retry }: ErrorInfo) {
  const t = useTranslations("common");

  useEffect(() => {
    logger.error("route error boundary", { error: String(error) });
  }, [error]);

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-6 text-center">
      <p role="alert">{t("error")}</p>
      <Button onClick={retry}>{t("retry")}</Button>
    </main>
  );
}
