
"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { Languages, ChevronDown } from "lucide-react";
import { useState, useTransition } from "react";

export default function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const changeLanguage = (nextLocale: "tr" | "en") => {
    setOpen(false);

    if (nextLocale === locale) return;

    startTransition(() => {
      router.replace(pathname, { locale: nextLocale });
    });
  };

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        disabled={isPending}
        className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
      >
        <Languages size={17} className="text-violet-600" />

        <span>{locale.toUpperCase()}</span>

        <ChevronDown
          size={15}
          className={`transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <>
          <button
            aria-label="Close language menu"
            className="fixed inset-0 z-10 cursor-default"
            onClick={() => setOpen(false)}
          />

          <div className="absolute right-0 top-full z-20 mt-2 w-40 overflow-hidden rounded-xl border border-gray-100 bg-white p-1 shadow-lg">
            <button
              onClick={() => changeLanguage("tr")}
              className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm transition hover:bg-violet-50 ${
                locale === "tr"
                  ? "bg-violet-50 font-semibold text-violet-700"
                  : "text-gray-600"
              }`}
            >
              <span>🇹🇷 Türkçe</span>
              {locale === "tr" && <span>✓</span>}
            </button>

            <button
              onClick={() => changeLanguage("en")}
              className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm transition hover:bg-violet-50 ${
                locale === "en"
                  ? "bg-violet-50 font-semibold text-violet-700"
                  : "text-gray-600"
              }`}
            >
              <span>🇬🇧 English</span>
              {locale === "en" && <span>✓</span>}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
