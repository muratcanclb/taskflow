"use client";

import { Link, usePathname } from "@/i18n/navigation";
import {
LayoutDashboard,
KanbanSquare,
FolderKanban,
CalendarDays,
Settings,
HelpCircle,
ChevronDown,
Plus,
Zap,
X,
} from "lucide-react";
import { useTranslations } from "next-intl";



export default function Sidebar({
open = false,
onClose,
}: {
open?: boolean;
onClose?: () => void;
}) {
const pathname = usePathname();
const t = useTranslations("Sidebar");
const tDashboard = useTranslations("Dashboard");
const menuItems = [
{ label: t(`dashboard`), href: "/dashboard", icon: LayoutDashboard },
{ label: t(`boards`), href: "/boards", icon: KanbanSquare },
{ label: t(`projects`), href: "/projects", icon: FolderKanban },
{ label: t(`calendar`), href: "/calendar", icon: CalendarDays },
];
return (
<>
{open && (
<div        className="fixed inset-0 z-40 bg-black/50 md:hidden"        onClick={onClose}      />
)}

  <aside
    className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-white/5 bg-[#17172E] text-white transition-transform duration-300 md:static md:translate-x-0 ${
      open ? "translate-x-0" : "-translate-x-full"
    }`}
  >
    <div className="flex h-20 items-center justify-between border-b border-white/10 px-7">
      <Link href="/dashboard" className="text-2xl font-bold tracking-tight">
        Task<span className="text-violet-400">Flow</span>
      </Link>

      <button onClick={onClose} className="md:hidden text-gray-400">
        <X size={21} />
      </button>
    </div>

    <div className="px-5 py-6">
      <button className="flex w-full items-center justify-between rounded-xl border border-white/10 bg-white/5 p-3 hover:bg-white/10">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-600 font-bold">
            T
          </div>
          <div className="text-left">
            <p className="text-sm font-semibold">TaskFlow {t(`team`)}</p>
          </div>
        </div>
        <ChevronDown size={16} className="text-gray-400" />
      </button>
    </div>

    <div className="px-5">
      <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-[2px] text-gray-500">
        {t(`workspace`)}
      </p>

      <nav className="space-y-1">
        {menuItems.map((item) => {
          const active =
            pathname === item.href ||
            (item.href !== "/dashboard" &&
              pathname.startsWith(item.href + "/"));

          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={`group flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition-all ${
                active
                  ? "bg-violet-600 text-white shadow-lg shadow-violet-950/30"
                  : "text-gray-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              <Icon size={19} />
              <span className="font-medium">{item.label}</span>
              {active && (
                <span className="ml-auto h-1.5 w-1.5 rounded-full bg-white" />
              )}
            </Link>
          );
        })}
      </nav>
    </div>

    <div className="mt-9 px-5">
      <div className="mb-3 flex items-center justify-between px-3">
        <p className="text-[11px] font-semibold uppercase tracking-[2px] text-gray-500">
          {t(`projects`)}
        </p>
        <button className="text-gray-500 hover:text-white">
          <Plus size={17} />
        </button>
      </div>

      <div className="space-y-2">
        <Link href="/projects" className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-gray-400 hover:bg-white/5 hover:text-white">
          <span className="h-2 w-2 rounded-full bg-violet-400" />
          {tDashboard(`projectNames.Website Redesign`)}
        </Link>
        <Link href="/projects" className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-gray-400 hover:bg-white/5 hover:text-white">
          <span className="h-2 w-2 rounded-full bg-cyan-400" />
          {tDashboard(`projectNames.Mobile Application`)}
        </Link>
        <Link href="/projects" className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-gray-400 hover:bg-white/5 hover:text-white">
          <span className="h-2 w-2 rounded-full bg-orange-400" />
          {tDashboard(`projectNames.Marketing Campaign`)}
        </Link>
      </div>
    </div>

    <div className="mt-auto space-y-4 p-5">
      <nav className="space-y-1 border-t border-white/10 pt-4">
        <Link href="/settings" className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-gray-400 hover:bg-white/5 hover:text-white">
          <Settings size={18} />
          Settings
        </Link>
        <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-gray-400 hover:bg-white/5 hover:text-white">
          <HelpCircle size={18} />
          Help & Support
        </button>
      </nav>
    </div>
  </aside>
</>

);
}