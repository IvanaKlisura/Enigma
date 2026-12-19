import { cn } from "@/lib/utils";

export function MozaikLogo({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-3", className)} aria-label="Enigma">
      <span className="grid size-10 shrink-0 grid-cols-2 gap-1 rounded-xl bg-primary p-2 shadow-glow">
        <span className="rounded-[2px] bg-primary-foreground" />
        <span className="rounded-[2px] bg-accent" />
        <span className="rounded-[2px] bg-accent" />
        <span className="rounded-[2px] bg-primary-foreground" />
      </span>
      <span className="font-display text-xl font-bold tracking-[0.18em] text-foreground">
        ENIGMA
      </span>
    </span>
  );
}
