import { useQuery } from "@tanstack/react-query";
import { Text, View } from "react-native";
import { useTranslations } from "use-intl";
import { trpc } from "@/lib/trpc";

export default function HomeScreen() {
  const t = useTranslations();
  const { status } = useQuery(trpc.health.queryOptions());
  const text = {
    pending: t("health.checking"),
    error: t("health.down"),
    success: t("health.ok"),
  }[status];
  return (
    <View className="flex-1 items-center justify-center gap-6 bg-background p-6">
      <Text accessibilityRole="header" className="text-2xl font-semibold text-foreground">
        {t("common.appName")}
      </Text>
      <Text accessibilityLiveRegion="polite" className="text-muted-foreground">
        {text}
      </Text>
    </View>
  );
}
