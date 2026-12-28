import type { Member, Task } from "@/types/board";

export const MEMBERS: Member[] = [
  { id: "mc", name: "Murat Can", initials: "MC", color: "bg-violet-100 text-violet-700" },
  { id: "ak", name: "Ayşe Kaya", initials: "AK", color: "bg-cyan-100 text-cyan-800" },
  { id: "jd", name: "John Doe", initials: "JD", color: "bg-orange-100 text-orange-800" },
  { id: "sk", name: "Selin Koç", initials: "SK", color: "bg-green-100 text-green-800" },
];

// Şimdilik görevler tarayıcıda saklanıyor. API gelince yalnızca bu dosya değişecek.
const SEED: Task[] = [
  { id: "1", assigneeId: "mc", column: "todo", priority: "high", titleKey: "homepage" },
  { id: "2", column: "todo", priority: "low", titleKey: "content" },
  { id: "3", assigneeId: "ak", column: "inProgress", priority: "medium", titleKey: "components" },
  { id: "4", assigneeId: "jd", column: "review", priority: "high", titleKey: "navigation" },
  { id: "5", assigneeId: "sk", column: "done", priority: "low", titleKey: "report" },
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
