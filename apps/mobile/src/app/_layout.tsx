import "../styles.css";
import { defaultLocale, locales } from "@starter/i18n";
import { messages } from "@starter/i18n/messages";
import { QueryClientProvider } from "@tanstack/react-query";
import { useLocales } from "expo-localization";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { IntlProvider } from "use-intl";
import { queryClient } from "@/lib/trpc";

export default function RootLayout() {
  const [device] = useLocales();
  const locale = locales.find((l) => l === device?.languageCode) ?? defaultLocale;
  return (
    <IntlProvider
      locale={locale}
      messages={messages[locale]}
      timeZone={Intl.DateTimeFormat().resolvedOptions().timeZone}
    >
      <QueryClientProvider client={queryClient}>
        <Stack screenOptions={{ headerShown: false }} />
        <StatusBar style="auto" />
      </QueryClientProvider>
    </IntlProvider>
  );
}
