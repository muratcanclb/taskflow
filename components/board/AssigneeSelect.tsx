import { useTranslations } from "next-intl";
import { MEMBERS } from "@/services/board.service";

export default function AssigneeSelect({
  value,
  onChange,
}: {
  value: string;
  onChange: (assigneeId: string) => void;
}) {
  const t = useTranslations("Board");

  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      aria-label={t("assignee")}
      className="w-full rounded-lg border border-gray-200 bg-white px-2 py-2 text-sm text-gray-600"
    >
      <option value="">{t("unassigned")}</option>
      {MEMBERS.map((member) => (
        <option key={member.id} value={member.id}>{member.name}</option>
      ))}
    </select>
  );
}