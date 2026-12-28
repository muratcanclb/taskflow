export const COLUMNS = ["todo", "inProgress", "review", "done"] as const;
export type ColumnId = (typeof COLUMNS)[number];
export type Priority = "high" | "medium" | "low";

export type Task = {
  id: string;
  column: ColumnId;
  priority: Priority;
  assigneeId?: string;
  // Örnek görevler çeviri anahtarı, kullanıcının eklediği görevler düz metin taşır.
  titleKey?: string;
  title?: string;
};

export const BOARDS = [
  { id: "website-redesign", nameKey: "website", color: "bg-violet-500" },
  { id: "mobile-application", nameKey: "mobile", color: "bg-cyan-500" },
  { id: "marketing-campaign", nameKey: "marketing", color: "bg-orange-500" },
] as const;

export type Member = {
  id: string;
  name: string;
  initials: string;
  color: string;
};
