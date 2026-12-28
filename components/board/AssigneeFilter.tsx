import { useTranslations } from "next-intl";
import Avatar from "./Avatar";
import { MEMBERS } from "@/services/board.service";

export default function AssigneeFilter({
  value,
  onChange,
}: {
  value: string | null;
  onChange: (value: string | null) => void;
}) {
  const t = useTranslations("Board");
  const options = [...MEMBERS.map((member) => ({ id: member.id, name: member.name, member })), { id: "", name: t("unassigned"), member: undefined }];

  return (
    <div role="group" aria-label={t("filter")} className="flex flex-wrap items-center gap-2">
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          onClick={() => onChange(value === option.id ? null : option.id)}
          aria-pressed={value === option.id}
          aria-label={option.name}
          title={option.name}
          className={`rounded-full p-0.5 ring-2 transition ${value === option.id ? "ring-violet-600" : "ring-transparent hover:ring-violet-200"}`}
        >
          <Avatar member={option.member} />
        </button>
      ))}
      {value !== null && (
        <button type="button" onClick={() => onChange(null)} className="text-sm font-semibold text-violet-600 hover:text-violet-700">
          {t("everyone")}
        </button>
      )}
    </div>
  );
}