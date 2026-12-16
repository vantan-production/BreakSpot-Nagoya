"use client";

import { useEffect } from "react";
import i18n from "../../src/providers/i18n";

const STORAGE_KEY = "breakspot:language";
const HTML_LANG: Record<string, string> = { kr: "ko", cn: "zh-CN" };

// 選んだ言語をこの端末に保存し、次に開いたときも同じ言語で表示する
export function LanguageMemory() {
  useEffect(() => {
    const handleChange = (language: string) => {
      document.documentElement.lang = HTML_LANG[language] ?? language;
      try {
        window.localStorage.setItem(STORAGE_KEY, language);
      } catch {
        // 保存できない設定のブラウザでも、開いている間は切り替えられる
      }
    };
    i18n.on("languageChanged", handleChange);

    let saved: string | null = null;
    try {
      saved = window.localStorage.getItem(STORAGE_KEY);
    } catch {
      // 読めないときは最初の言語のまま
    }
    if (saved && ["en", "ja", "kr", "cn"].includes(saved)) {
      i18n.changeLanguage(saved);
    }

    return () => i18n.off("languageChanged", handleChange);
  }, []);

  return null;
}
