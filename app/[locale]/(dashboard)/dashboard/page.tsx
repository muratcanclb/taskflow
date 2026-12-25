
import { getTranslations } from "next-intl/server";
import {
  ListTodo,
  CheckCircle2,
  Clock3,
  TrendingUp,
  ArrowUpRight,
  MoreHorizontal,
  Plus,
  CalendarDays,
  Users,
  CircleCheck,
  Circle,
} from "lucide-react";

const stats = [
  {
    title: "totalTasks",
    value: "128",
    change: "+12%",
    description: "comparedLastMonth",
    icon: ListTodo,
    color: "bg-violet-50 text-violet-600",
  },
  {
    title: "completed",
    value: "86",
    change: "+8.5%",
    description: "comparedLastMonth",
    icon: CheckCircle2,
    color: "bg-green-50 text-green-600",
  },
  {
    title: "inProgress",
    value: "24",
    change: "+4.2%",
    description: "activeTasks",
    icon: Clock3,
    color: "bg-orange-50 text-orange-600",
  },
  {
    title: "productivity",
    value: "84%",
    change: "+12.5%",
    description: "comparedLastMonth",
    icon: TrendingUp,
    color: "bg-blue-50 text-blue-600",
  },
];

const projects = [
  {
    name: "Website Redesign",
    category: "design",
    progress: 75,
    tasks: "18/24",
    color: "bg-violet-600",
    members: ["MC", "AK", "JD"],
  },
  {
    name: "Mobile Application",
    category: "development",
    progress: 45,
    tasks: "9/20",
    color: "bg-blue-500",
    members: ["MC", "SK"],
  },
  {
    name: "Marketing Campaign",
    category: "marketing",
    progress: 90,
    tasks: "27/30",
    color: "bg-green-500",
    members: ["AK", "JD", "SK"],
  },
];

const tasks = [
  {
    title: "Complete homepage design",
    project: "Website Redesign",
    date: "today",
    priority: "high",
    completed: false,
  },
  {
    title: "Review mobile UI components",
    project: "Mobile Application",
    date: "tomorrow",
    priority: "medium",
    completed: false,
  },
  {
    title: "Prepare campaign report",
    project: "Marketing Campaign",
    date: "dec28",
    priority: "low",
    completed: true,
  },
  {
    title: "Fix responsive navigation",
    project: "Website Redesign",
    date: "dec29",
    priority: "high",
    completed: false,
  },
];

export default async function DashboardPage() {
  const t = await getTranslations("Dashboard");

  return (
    <div className="space-y-8">
      {/* Page Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {t("title")}
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            {t("welcome")}
          </p>
        </div>

        <button className="flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-violet-700">
          <Plus size={18} />
          {t("createProject")}
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <div className={`rounded-xl p-3 ${stat.color}`}>
                  <Icon size={22} />
                </div>

                <span className="flex items-center gap-1 text-xs font-semibold text-green-600">
                  <ArrowUpRight size={14} />
                  {stat.change}
                </span>
              </div>

              <div className="mt-5">
                <p className="text-sm text-gray-500">
                  {t(`stats.${stat.title}`)}
                </p>
                <h2 className="mt-1 text-3xl font-bold text-gray-900">
                  {stat.value}
                </h2>
                <p className="mt-2 text-xs text-gray-400">
                  {t(`stats.${stat.description}`)}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Projects */}
        <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm xl:col-span-2">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                {t("projectOverview")}
              </h2>
              <p className="mt-1 text-sm text-gray-400">
                {t("projectDescription")}
              </p>
            </div>

            <button className="rounded-lg p-2 text-gray-400 hover:bg-gray-100">
              <MoreHorizontal size={20} />
            </button>
          </div>

          <div className="space-y-7">
            {projects.map((project) => (
              <div key={project.name}>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-semibold text-gray-800">
                      {t(`projectNames.${project.name}`)}
                    </h3>
                    <p className="mt-1 text-xs text-gray-400">
                      {t(`categories.${project.category}`)} · {project.tasks} {t("tasks")}
                    </p>
                  </div>

                  <span className="text-sm font-bold text-gray-700">
                    {project.progress}%
                  </span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                  <div
                    className={`h-full rounded-full ${project.color}`}
                    style={{ width: `${project.progress}%` }}
                  />
                </div>

                <div className="mt-3 flex items-center justify-between">
                  <div className="flex -space-x-2">
                    {project.members.map((member, index) => (
                      <div
                        key={`${member}-${index}`}
                        className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-violet-100 text-[10px] font-bold text-violet-700"
                      >
                        {member}
                      </div>
                    ))}
                  </div>

                  <span className="text-xs text-gray-400">
                    {t("teamMembers")}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Productivity */}
        <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                {t("productivity")}
              </h2>
              <p className="mt-1 text-sm text-gray-400">
                {t("weeklyPerformance")}
              </p>
            </div>
            <TrendingUp size={20} className="text-violet-600" />
          </div>

          <div className="mt-8 flex flex-col items-center">
            <div
              className="flex h-44 w-44 items-center justify-center rounded-full"
              style={{
                background:
                  "conic-gradient(#7c3aed 0% 84%, #ede9fe 84% 100%)",
              }}
            >
              <div className="flex h-36 w-36 flex-col items-center justify-center rounded-full bg-white">
                <span className="text-4xl font-bold text-gray-900">
                  84%
                </span>
                <span className="mt-1 text-xs text-gray-400">
                  {t("productivity")}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-8 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-violet-600" />
                <span className="text-sm text-gray-500">
                  {t("completed")}
                </span>
              </div>
              <span className="text-sm font-semibold text-gray-800">84%</span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-violet-100" />
                <span className="text-sm text-gray-500">
                  {t("remaining")}
                </span>
              </div>
              <span className="text-sm font-semibold text-gray-800">16%</span>
            </div>
          </div>
        </section>
      </div>

      {/* Recent Tasks */}
      <section className="rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 p-6">
          <div>
            <h2 className="text-lg font-bold text-gray-900">
              {t("recentTasks")}
            </h2>
            <p className="mt-1 text-sm text-gray-400">
              {t("recentTasksDescription")}
            </p>
          </div>

          <button className="text-sm font-semibold text-violet-600 hover:text-violet-700">
            {t("viewAllTasks")} →
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left">
            <thead className="bg-gray-50">
              <tr className="text-xs uppercase tracking-wider text-gray-400">
                <th className="px-6 py-4 font-medium">{t("task")}</th>
                <th className="px-6 py-4 font-medium">{t("project")}</th>
                <th className="px-6 py-4 font-medium">{t("dueDate")}</th>
                <th className="px-6 py-4 font-medium">{t("priority")}</th>
                <th className="px-6 py-4 font-medium">{t("status")}</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {tasks.map((task) => (
                <tr key={task.title} className="transition hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      {task.completed ? (
                        <CircleCheck size={19} className="text-green-500" />
                      ) : (
                        <Circle size={19} className="text-gray-300" />
                      )}
                      <span
                        className={`text-sm font-medium ${
                          task.completed
                            ? "text-gray-400 line-through"
                            : "text-gray-700"
                        }`}
                      >
                        {t(`taskNames.${task.title}`)}
                      </span>
                    </div>
                  </td>

                  <td className="px-6 py-4 text-sm text-gray-500">
                    {t(`projectNames.${task.project}`)}
                  </td>

                  <td className="px-6 py-4 text-sm text-gray-500">
                    <span className="flex items-center gap-2">
                      <CalendarDays size={15} />
                      {t(`dates.${task.date}`)}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                        task.priority === "high"
                          ? "bg-red-50 text-red-600"
                          : task.priority === "medium"
                            ? "bg-orange-50 text-orange-600"
                            : "bg-green-50 text-green-600"
                      }`}
                    >
                      {t(`priorities.${task.priority}`)}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                        task.completed
                          ? "bg-green-50 text-green-600"
                          : "bg-blue-50 text-blue-600"
                      }`}
                    >
                      {task.completed
                        ? t("stats.completed")
                        : t("stats.inProgress")}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Bottom Info */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-violet-100 bg-violet-50/60 p-5">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-violet-100 p-3 text-violet-600">
            <Users size={21} />
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-800">
              {t("teamSync")}
            </p>
            <p className="mt-1 text-xs text-gray-500">
              {t("teamSyncDescription")}
            </p>
          </div>
        </div>

        <button className="rounded-lg bg-violet-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-violet-700">
          {t("inviteMembers")}
        </button>
      </div>
    </div>
  );
}
