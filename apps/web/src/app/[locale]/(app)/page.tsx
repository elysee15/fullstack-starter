import { getTranslations } from "next-intl/server";
import { HealthStatus } from "@/components/health-status";
import { getQueryClient, HydrateClient, trpc } from "@/trpc/server";

export default async function HomePage() {
  const t = await getTranslations("common");
  void getQueryClient().prefetchQuery(trpc.health.queryOptions());
  return (
    <HydrateClient>
      <h1 className="text-2xl font-semibold">{t("appName")}</h1>
      <HealthStatus />
    </HydrateClient>
  );
}
