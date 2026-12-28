import type { Task } from "@/types/board";

// Şimdilik görevler tarayıcıda saklanıyor. API gelince yalnızca bu dosya değişecek.
const SEED: Task[] = [
  { id: "1", column: "todo", priority: "high", titleKey: "homepage" },
  { id: "2", column: "todo", priority: "low", titleKey: "content" },
  { id: "3", column: "inProgress", priority: "medium", titleKey: "components" },
  { id: "4", column: "review", priority: "high", titleKey: "navigation" },
  { id: "5", column: "done", priority: "low", titleKey: "report" },
];

const cache = new Map<string, Task[]>();
const listeners = new Set<() => void>();

export function getTasks(boardId: string): Task[] {
  let tasks = cache.get(boardId);
  if (!tasks) {
    tasks = SEED;
    try {
      const saved = JSON.parse(localStorage.getItem(`taskflow:${boardId}`) ?? "null");
      if (Array.isArray(saved)) tasks = saved;
    } catch {
      // Depolama kapalı veya veri bozuksa örnek görevlerle devam et.
    }
    cache.set(boardId, tasks);
  }
  return tasks;
}

export function saveTasks(boardId: string, tasks: Task[]) {
  cache.set(boardId, tasks);
  try {
    localStorage.setItem(`taskflow:${boardId}`, JSON.stringify(tasks));
  } catch {
    // Kaydedilemese de görevler oturum boyunca bellekte kalır.
  }
  listeners.forEach((listener) => listener());
}

export function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function createTaskId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
