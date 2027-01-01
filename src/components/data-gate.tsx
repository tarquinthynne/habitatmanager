import type { ReactNode } from "react";
import { ErrorNote } from "@/components/ui";
import { useI18n } from "@/lib/i18n";
import type { WorldData } from "@/lib/pokopia/types";
import { useWorld } from "@/lib/pokopia/use-world";

export function DataGate({ children }: { children: (world: WorldData) => ReactNode }) {
  const query = useWorld();
  const { m } = useI18n();
  if (query.isPending) {
    return <p className="text-sm text-muted">{m.common.loadingWorld}</p>;
  }
  if (query.isError || !query.data) {
    const message = query.error instanceof Error ? query.error.message : "";
    const text =
      message === "Unauthorized" || !message
        ? message === "Unauthorized"
          ? m.common.sessionExpired
          : m.common.catalogueFailed
        : (m.errors[message] ?? message);
    return <ErrorNote>{text}</ErrorNote>;
  }
  return children(query.data);
}