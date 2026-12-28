import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { BOARDS } from "@/types/board";

export default async function BoardsPage() {
  const t = await getTranslations("Board");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">{t("title")}</h1>
        <p className="mt-1 text-sm text-gray-500">{t("description")}</p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {BOARDS.map((board) => (
          <Link
            key={board.id}
            href={`/boards/${board.id}`}
            className="flex items-center gap-3 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:shadow-md"
          >
            <span className={`h-3 w-3 rounded-full ${board.color}`} />
            <span className="font-semibold text-gray-800">{t(`names.${board.nameKey}`)}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
