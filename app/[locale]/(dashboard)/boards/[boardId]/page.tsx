import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { ArrowLeft } from "lucide-react";
import KanbanBoard from "@/components/board/KanbanBoard";
import { Link } from "@/i18n/navigation";
import { BOARDS } from "@/types/board";

export default async function BoardPage({
  params,
}: {
  params: Promise<{ boardId: string }>;
}) {
  const { boardId } = await params;
  const board = BOARDS.find((item) => item.id === boardId);
  if (!board) notFound();

  const t = await getTranslations("Board");

  return (
    <div className="space-y-6">
      <div>
        <Link href="/boards" className="inline-flex items-center gap-1.5 text-sm font-medium text-violet-600 hover:text-violet-700">
          <ArrowLeft size={16} />
          {t("back")}
        </Link>
        <h1 className="mt-2 text-2xl font-bold text-gray-900">{t(`names.${board.nameKey}`)}</h1>
        <p className="mt-1 text-sm text-gray-500">{t("hint")}</p>
      </div>

      <KanbanBoard key={board.id} boardId={board.id} />
    </div>
  );
}
