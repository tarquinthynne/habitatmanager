import { cn } from "@/lib/utils";
import { useI18n } from "@/lib/i18n";

export function MoveNote() {
  const { m } = useI18n();
  return <p className="text-sm font-semibold text-danger">{m.common.movePokemon}</p>;
}

export function StatusPill({
  kind,
  assigned,
  text,
}: {
  kind: "habitat" | "location";
  assigned: boolean;
  text: string;
}) {
  const tone =
    kind === "habitat"
      ? assigned
        ? "bg-habitat-soft text-habitat"
        : "bg-missing-soft text-missing"
      : assigned
        ? "bg-location-soft text-location"
        : "bg-open-soft text-open";
  const dot =
    kind === "habitat"
      ? assigned
        ? "bg-habitat"
        : "bg-missing"
      : assigned
        ? "bg-location"
        : "bg-open";
  return (
    <span className={cn("inline-flex max-w-full items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold", tone)}>
      <span className={cn("h-1.5 w-1.5 shrink-0 rounded-full", dot)} aria-hidden />
      <span className="truncate">{text}</span>
    </span>
  );
}
