"use client";

import { LanguageProvider } from "../lib/i18n";
import Preloader from "../components/Preloader";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider>
      <Preloader />
      {children}
    </LanguageProvider>
  );
}
