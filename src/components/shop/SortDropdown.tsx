import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { SORT_OPTIONS } from "@/lib/catalog";

export function SortDropdown({ value, onChange }: { value: string | undefined; onChange: (v: string | undefined) => void }) {
  const current = SORT_OPTIONS.some((o) => o.value === value) ? (value ?? "featured") : "featured";
  return (
    <Select value={current} onValueChange={(v) => onChange(v === "featured" ? undefined : v)}>
      <SelectTrigger
        aria-label="Sort products"
        className="h-11 w-auto min-w-0 gap-3 rounded-none border-border bg-transparent px-4 text-xs tracking-[0.08em] shadow-none focus:ring-1 focus:ring-gold"
      >
        <span className="eyebrow hidden text-[0.625rem] text-muted-foreground sm:inline">Sort</span>
        <SelectValue />
      </SelectTrigger>
      <SelectContent align="end" className="rounded-none border-border bg-popover shadow-none" data-lenis-prevent>
        {SORT_OPTIONS.map((o) => (
          <SelectItem
            key={o.value}
            value={o.value}
            className="rounded-none py-2.5 text-sm focus:bg-sand focus:text-foreground"
          >
            {o.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
