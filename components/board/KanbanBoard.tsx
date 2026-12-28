"use client";

import { useState, useSyncExternalStore } from "react";
import { useTranslations } from "next-intl";
import { Plus } from "lucide-react";
import AssigneeFilter from "./AssigneeFilter";
import AssigneeSelect from "./AssigneeSelect";
import TaskCard from "./TaskCard";
import { createTaskId, getTasks, saveTasks, subscribe } from "@/services/board.service";
import { COLUMNS, type ColumnId, type Priority, type Task } from "@/types/board";

const columnColors: Record<ColumnId, string> = {
  todo: "border-gray-400",
  inProgress: "border-blue-500",
  review: "border-orange-500",
  done: "border-green-500",
};

const serverSnapshot = () => null;

export default function KanbanBoard({ boardId }: { boardId: string }) {
  const t = useTranslations("Board");
  const tasks = useSyncExternalStore<Task[] | null>(
    subscribe,
    () => getTasks(boardId),
    serverSnapshot,
  );
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [adding, setAdding] = useState<ColumnId | null>(null);
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState<Priority>("medium");

  // null: herkes, "": atanmamış
  const [filter, setFilter] = useState<string | null>(null);
  const [assigneeId, setAssigneeId] = useState("");

  if (!tasks) return <p className="text-sm text-gray-500">{t("loading")}</p>;

  const move = (id: string, column: ColumnId) => {
    const task = tasks.find((item) => item.id === id);
    if (!task || task.column === column) return;
    saveTasks(boardId, [...tasks.filter((item) => item.id !== id), { ...task, column }]);
  };

  const assign = (id: string, nextId: string) => {
    saveTasks(
      boardId,
      tasks.map((item) => (item.id === id ? { ...item, assigneeId: nextId || undefined } : item)),
    );
  };

  const addTask = (e: React.FormEvent, column: ColumnId) => {
    e.preventDefault();
    if (!title.trim()) return;
    saveTasks(boardId, [
      ...tasks,
      { id: createTaskId(), column, priority, assigneeId: assigneeId || undefined, title: title.trim() },
    ]);
    setTitle("");
    setAdding(null);
  };

  return (
    <div className="space-y-4">
      <AssigneeFilter value={filter} onChange={setFilter} />

      <div className="flex snap-x gap-4 overflow-x-auto pb-4">
      {COLUMNS.map((column) => {
        const items = tasks.filter(
          (task) => task.column === column && (filter === null || (task.assigneeId ?? "") === filter),
        );

        return (
          <section
            key={column}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              if (draggedId) move(draggedId, column);
              setDraggedId(null);
            }}
            className={`flex min-h-96 w-72 shrink-0 snap-start flex-col rounded-2xl border-t-4 bg-gray-100 p-3 xl:w-auto xl:min-w-0 xl:flex-1 ${columnColors[column]}`}
          >
            <h2 className="mb-3 flex items-center justify-between px-1 text-sm font-bold text-gray-800">
              {t(`columns.${column}`)}
              <span className="font-medium text-gray-500">{items.length}</span>
            </h2>

            <ul className="space-y-3">
              {items.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  dragged={draggedId === task.id}
                  onDragStart={() => setDraggedId(task.id)}
                  onDragEnd={() => setDraggedId(null)}
                  onMove={(target) => move(task.id, target)}
                  onAssign={(assigneeId) => assign(task.id, assigneeId)}
                  onDelete={() => saveTasks(boardId, tasks.filter((item) => item.id !== task.id))}
                />
              ))}
            </ul>

            {adding === column ? (
              <form onSubmit={(e) => addTask(e, column)} className="mt-3 space-y-2">
                <input
                  autoFocus
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  onKeyDown={(e) => e.key === "Escape" && setAdding(null)}
                  placeholder={t("taskTitle")}
                  aria-label={t("taskTitle")}
                  className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-800 outline-violet-500"
                />
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as Priority)}
                  aria-label={t("priority")}
                  className="w-full rounded-lg border border-gray-200 bg-white px-2 py-2 text-sm text-gray-600"
                >
                  {(["high", "medium", "low"] as const).map((option) => (
                    <option key={option} value={option}>{t(`priorities.${option}`)}</option>
                  ))}
                </select>
                <AssigneeSelect value={assigneeId} onChange={setAssigneeId} />
                <div className="flex gap-2">
                  <button type="submit" className="rounded-lg bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-700">
                    {t("add")}
                  </button>
                  <button type="button" onClick={() => setAdding(null)} className="rounded-lg px-3 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-200">
                    {t("cancel")}
                  </button>
                </div>
              </form>
            ) : (
              <button
                onClick={() => { setAdding(column); setTitle(""); setAssigneeId(filter ?? ""); }}
                className="mt-3 flex items-center gap-2 rounded-lg px-2 py-2 text-sm font-medium text-gray-500 hover:bg-gray-200 hover:text-violet-700"
              >
                <Plus size={16} />
                {t("addTask")}
              </button>
            )}
          </section>
        );
      })}
      </div>
    </div>
  );
}