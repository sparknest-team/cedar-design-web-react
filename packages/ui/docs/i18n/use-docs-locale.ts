import { useLayoutEffect } from "react";
import { addI18nMessages, cedarEnUS, useLocale as setLocale } from "@cedar-design/ui-react/locale";

export function useDocsLocale(language: "en-US" | "zh-CN") {
  useLayoutEffect(() => {
    if (language === "en-US") addI18nMessages({ "en-US": cedarEnUS });
    setLocale(language);
  }, [language]);
}
