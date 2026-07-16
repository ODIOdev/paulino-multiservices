"use client";

import { useLanguage, type Locale } from "../lib/i18n";

export default function LanguageToggle() {
  const { locale, setLocale, t } = useLanguage();

  return (
    <div className="lang-toggle" role="group" aria-label={t("lang.label")}>
      {(["en", "es"] as Locale[]).map((code) => (
        <button
          key={code}
          type="button"
          className={locale === code ? "is-active" : ""}
          onClick={() => setLocale(code)}
          aria-pressed={locale === code}
        >
          {t(`lang.${code}`)}
        </button>
      ))}
    </div>
  );
}
