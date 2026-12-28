import { UserRound } from "lucide-react";
import type { Member } from "@/types/board";

export default function Avatar({ member }: { member?: Member }) {
  return (
    <span
      aria-hidden="true"
      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
        member ? member.color : "border border-dashed border-gray-400 text-gray-500"
      }`}
    >
      {member ? member.initials : <UserRound size={15} />}
    </span>
  );
}
