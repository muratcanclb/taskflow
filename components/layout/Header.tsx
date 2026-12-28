"use client";

import { useState } from "react";
import LanguageSwitcher from "./LanguageSwitcher";
import {
  Search,
  Bell,
  ChevronDown,
  Menu,
  Plus,
} from "lucide-react";
import { useTranslations } from "next-intl";
export default function Header({
  onMenuClick,
}: {
  onMenuClick?: () => void;
}) {
  const [search, setSearch] = useState("");
  const t = useTranslations("Header");
  return (
    <header className="sticky top-0 z-30 flex h-20 shrink-0 items-center justify-between border-b border-gray-100 bg-white px-5 md:px-8">
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 md:hidden"
          aria-label="Open menu"
        >
          <Menu size={22} />
        </button>
        <div>
          <h1 className="text-lg font-semibold text-gray-800">
            {t(`myWorkspace`)}
          </h1>
          <p className="hidden text-xs text-gray-400 sm:block">
            {t(`description`)}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-3 md:gap-5">
        <div className="hidden items-center gap-2 rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 sm:flex">
          <Search size={17} className="text-gray-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder= {t(`search`)}
            className="w-36 bg-transparent text-sm outline-none placeholder:text-gray-400 md:w-52"
          />
          <kbd className="hidden rounded border border-gray-200 bg-white px-1.5 py-0.5 text-[10px] text-gray-400 md:block">
            Ctrl K
          </kbd>
        </div>
        <button className="hidden items-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm shadow-violet-200 transition hover:bg-violet-700 sm:flex">
          <Plus size={17} />
          {t(`createNew`)}
        </button>
        <button
          aria-label="Notifications"
          className="relative rounded-xl p-2.5 text-gray-500 transition hover:bg-gray-100 hover:text-gray-800"
        >
          <Bell size={20} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-red-500" />
        </button>
        <div className="h-8 w-px bg-gray-200" />
          <LanguageSwitcher />
        <button className="flex items-center gap-2 rounded-xl p-1.5 transition hover:bg-gray-50">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-100 text-sm font-bold text-violet-700">
            MC
          </div>
          <div className="hidden text-left sm:block">
            <p className="text-sm font-semibold text-gray-800">Murat Can</p>
            <p className="text-xs text-gray-400">Administrator</p>
          </div>

          <ChevronDown size={16} className="hidden text-gray-400 sm:block" />
        </button>
        
      </div>
    </header>
  );
}