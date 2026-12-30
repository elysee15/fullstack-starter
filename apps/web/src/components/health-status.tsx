"use client";

import { useQuery } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { useTRPC } from "@/trpc/react";

export function HealthStatus() {
  const t = useTranslations("health");
  const { status } = useQuery(useTRPC().health.queryOptions());
  const text = { pending: t("checking"), error: t("down"), success: t("ok") }[status];
  return (
    <p role="status" className="text-muted-foreground">
      {text}
    </p>
  );
}
