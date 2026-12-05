"use client";

import * as React from "react";
import { ChevronDown, SlidersHorizontal, X } from "lucide-react";
import type { SearchFilters } from "@/types/job";
import { cn } from "@/lib/utils";
import { activeFilterChips, activeFilterCount, clearFilterGroups, removeFilterChip } from "@/lib/search";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogTitle, SheetContent } from "@/components/ui/dialog";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { countForGroup, filterGroups, FilterGroupContent } from "./filter-controls";

interface FilterBarProps {
  filters: SearchFilters;
  onChange: (next: SearchFilters) => void;
  resultCount: number;
  className?: string;
}

export function FilterBar({ filters, onChange, resultCount, className }: FilterBarProps) {
  const total = activeFilterCount(filters);
  const chips = activeFilterChips(filters);
  const [openGroup, setOpenGroup] = React.useState<string | null>(null);
  const [sheetOpen, setSheetOpen] = React.useState(false);

  return (
    <div className={className}>
      {/* Desktop and tablet: compact dropdown filters */}
      <div className="hidden flex-wrap items-center gap-1.5 md:flex" role="group" aria-label="Filters">
        {filterGroups.map((g) => {
          const n = countForGroup(filters, g.key);
          return (
            <Popover key={g.key} open={openGroup === g.key} onOpenChange={(o) => setOpenGroup(o ? g.key : null)}>
              <PopoverTrigger asChild>
                <button
                  type="button"
                  className={cn(
                    "inline-flex h-8 items-center gap-1 rounded-full border bg-white px-3 text-[13px] font-medium transition-colors hover:bg-secondary",
                    n > 0 ? "border-primary bg-primary/5 text-primary" : "border-input text-foreground",
                    openGroup === g.key && "border-primary",
                  )}
                  aria-label={n > 0 ? `${g.label}, ${n} selected` : g.label}
                >
                  {g.label}
                  {n > 0 && (
                    <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-white">
                      {n}
                    </span>
                  )}
                  <ChevronDown className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                </button>
              </PopoverTrigger>
              <PopoverContent className={g.key === "salary" ? "w-72" : "w-56"}>
                <FilterGroupContent
                  group={g.key}
                  filters={filters}
                  onChange={onChange}
                  idPrefix={`f-${g.key}`}
                  onApplied={() => setOpenGroup(null)}
                />
              </PopoverContent>
            </Popover>
          );
        })}

        {total > 0 && (
          <Button variant="ghost" size="sm" onClick={() => onChange(clearFilterGroups(filters))} className="h-8 text-[13px] text-primary">
            Clear filters
          </Button>
        )}
      </div>

      {/* Mobile: a single button that opens a drawer */}
      <div className="flex items-center gap-2 md:hidden">
        <Dialog open={sheetOpen} onOpenChange={setSheetOpen}>
          <Button variant="outline" size="sm" onClick={() => setSheetOpen(true)} className="rounded-full" aria-haspopup="dialog">
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" /> Filters
            {total > 0 && (
              <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-white">
                {total}
              </span>
            )}
          </Button>
          <SheetContent side="bottom" aria-describedby={undefined} className="h-[85dvh]">
            <div className="border-b border-border px-4 py-4">
              <DialogTitle>Filters</DialogTitle>
            </div>
            <div className="flex-1 space-y-5 overflow-y-auto px-4 py-4">
              {filterGroups.map((g) => (
                <fieldset key={g.key}>
                  <legend className="mb-1.5 text-sm font-semibold">{g.label}</legend>
                  <FilterGroupContent group={g.key} filters={filters} onChange={onChange} idPrefix={`m-${g.key}`} />
                </fieldset>
              ))}
            </div>
            <div className="flex gap-2 border-t border-border p-3">
              <Button variant="outline" className="flex-1" onClick={() => onChange(clearFilterGroups(filters))} disabled={total === 0}>
                Clear all
              </Button>
              <DialogClose asChild>
                <Button className="flex-1">
                  Show {resultCount} {resultCount === 1 ? "job" : "jobs"}
                </Button>
              </DialogClose>
            </div>
          </SheetContent>
        </Dialog>
      </div>

      {chips.length > 0 && (
        <ul className="mt-2 flex flex-wrap items-center gap-1.5" aria-label="Active filters">
          {chips.map((chip) => (
            <li key={`${chip.key}-${chip.value ?? "x"}`}>
              <button
                type="button"
                onClick={() => onChange(removeFilterChip(filters, chip))}
                className="inline-flex items-center gap-1 rounded-full border border-primary/25 bg-primary/5 py-0.5 pl-2.5 pr-1.5 text-[12px] font-medium text-primary hover:bg-primary/10"
                aria-label={`Remove filter: ${chip.label}`}
              >
                {chip.label}
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </li>
          ))}
          <li className="md:hidden">
            <button
              type="button"
              onClick={() => onChange(clearFilterGroups(filters))}
              className="px-1.5 py-1 text-[12px] font-semibold text-primary hover:underline"
            >
              Clear filters
            </button>
          </li>
        </ul>
      )}
    </div>
  );
}
