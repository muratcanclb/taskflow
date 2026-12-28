import { useTranslations } from "next-intl";
import { Trash2 } from "lucide-react";
import Avatar from "./Avatar";
import { MEMBERS } from "@/services/board.service";
import { COLUMNS, type ColumnId, type Priority, type Task } from "@/types/board";

const priorityColors: Record<Priority, string> = {
  high: "bg-red-50 text-red-600",
  medium: "bg-orange-50 text-orange-600",
  low: "bg-green-50 text-green-600",
};

export default function TaskCard({
  task,
  dragged,
  onDragStart,
  onDragEnd,
  onMove,
  onAssign,
  onDelete,
}: {
  task: Task;
  dragged: boolean;
  onDragStart: () => void;
  onDragEnd: () => void;
  onMove: (column: ColumnId) => void;
  onAssign: (assigneeId: string) => void;
  onDelete: () => void;
}) {
  const t = useTranslations("Board");
  const name = task.titleKey ? t(`samples.${task.titleKey}`) : task.title;
  const member = MEMBERS.find((item) => item.id === task.assigneeId);

  return (
    <li
      draggable
      onDragStart={(e) => {
        e.dataTransfer.setData("text/plain", task.id);
        onDragStart();
      }}
      onDragEnd={onDragEnd}
      className={`cursor-grab rounded-xl border border-gray-200 bg-white p-4 shadow-sm ${dragged ? "opacity-40" : ""}`}
    >
      <div className="flex items-start justify-between gap-2">
        <p className="min-w-0 break-words text-sm font-medium text-gray-800">{name}</p>
        <button
          onClick={onDelete}
          aria-label={`${t("delete")}: ${name}`}
          className="rounded p-1 text-gray-400 hover:bg-red-50 hover:text-red-600"
        >
          <Trash2 size={15} />
        </button>
      </div>

      <span className={`mt-3 inline-block rounded-lg px-2.5 py-1 text-xs font-semibold ${priorityColors[task.priority]}`}>
        {t(`priorities.${task.priority}`)}
      </span>

      <div className="mt-3 flex items-center justify-between gap-2">
        {/* Dokunmatik ekran ve klavye için sürüklemeye alternatif */}
        <select
          value={task.column}
          onChange={(e) => onMove(e.target.value as ColumnId)}
          aria-label={`${t("move")}: ${name}`}
          className="min-w-0 rounded-lg border border-gray-200 bg-white px-1 py-1 text-xs text-gray-600"
        >
          {COLUMNS.map((option) => (
            <option key={option} value={option}>{t(`columns.${option}`)}</option>
          ))}
        </select>

        {/* Görünmez select avatarın üstünde durur, tıklayınca kişi listesi açılır */}
        <div
          title={member?.name ?? t("unassigned")}
          className="relative rounded-full focus-within:ring-2 focus-within:ring-violet-600"
        >
          <Avatar member={member} />
          <select
            value={task.assigneeId ?? ""}
            onChange={(e) => onAssign(e.target.value)}
            aria-label={`${t("assignee")}: ${name}`}
            className="absolute inset-0 w-full cursor-pointer opacity-0"
          >
            <option value="">{t("unassigned")}</option>
            {MEMBERS.map((item) => (
              <option key={item.id} value={item.id}>{item.name}</option>
            ))}
          </select>
        </div>
      </div>
    </li>
  );
}