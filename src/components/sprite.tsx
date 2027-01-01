import { useState } from "react";
import { cn } from "@/lib/utils";

export function Sprite({
  src,
  name,
  className,
}: {
  src: string | null;
  name: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) {
    return (
      <span
        className={cn(
          "grid h-12 w-12 shrink-0 place-items-center rounded-md bg-paper-deep text-sm font-semibold text-moss",
          className,
        )}
        aria-hidden
      >
        {name.slice(0, 1)}
      </span>
    );
  }
  return (
    <img
      src={src}
      alt=""
      loading="lazy"
      onError={() => setFailed(true)}
      className={cn("h-12 w-12 shrink-0 object-contain", className)}
    />
  );
}
