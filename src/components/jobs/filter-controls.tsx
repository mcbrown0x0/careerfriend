"use client";

import * as React from "react";
import type { SearchFilters } from "@/types/job";
import {
  datePostedLabels,
  datePostedOptions,
  employmentTypeLabels,
  employmentTypeOptions,
  experienceLevelLabels,
  experienceLevelOptions,
  sourceLabels,
  sourceOptions,
  workArrangementLabels,
  workArrangementOptions,
} from "@/lib/labels";
import { Button } from "@/components/ui/button";
import { FieldError, Input } from "@/components/ui/input";

export type FilterGroupKey = "work" | "salary" | "date" | "type" | "level" | "source";

export const filterGroups: { key: FilterGroupKey; label: string }[] = [
  { key: "work", label: "Work type" },
  { key: "salary", label: "Pay" },
  { key: "date", label: "Date posted" },
  { key: "type", label: "Job type" },
  { key: "level", label: "Experience" },
  { key: "source", label: "Source" },
];

export function countForGroup(f: SearchFilters, key: FilterGroupKey): number {
  switch (key) {
    case "work":
      return f.workTypes.length;
    case "salary":
      return f.minSalary !== undefined || f.maxSalary !== undefined ? 1 : 0;
    case "date":
      return f.datePosted !== "any" ? 1 : 0;
    case "type":
      return f.employmentTypes.length;
    case "level":
      return f.experienceLevels.length;
    case "source":
      return f.sources.length;
  }
}

function toggle<T>(list: T[], value: T): T[] {
  return list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
}

function CheckboxRow({ id, label, checked, onChange }: { id: string; label: string; checked: boolean; onChange: () => void }) {
  return (
    <label htmlFor={id} className="flex cursor-pointer items-center gap-2.5 rounded-md px-1 py-1.5 text-sm hover:bg-secondary">
      <input id={id} type="checkbox" checked={checked} onChange={onChange} className="h-4 w-4 rounded border-input accent-primary" />
      {label}
    </label>
  );
}

function RadioRow({ name, id, label, checked, onChange }: { name: string; id: string; label: string; checked: boolean; onChange: () => void }) {
  return (
    <label htmlFor={id} className="flex cursor-pointer items-center gap-2.5 rounded-md px-1 py-1.5 text-sm hover:bg-secondary">
      <input id={id} type="radio" name={name} checked={checked} onChange={onChange} className="h-4 w-4 accent-primary" />
      {label}
    </label>
  );
}

function SalaryControl({ filters, onChange, idPrefix, onApplied }: Props & { idPrefix: string; onApplied?: () => void }) {
  const [min, setMin] = React.useState(filters.minSalary?.toString() ?? "");
  const [max, setMax] = React.useState(filters.maxSalary?.toString() ?? "");
  const [error, setError] = React.useState("");

  React.useEffect(() => {
    setMin(filters.minSalary?.toString() ?? "");
    setMax(filters.maxSalary?.toString() ?? "");
  }, [filters.minSalary, filters.maxSalary]);

  const apply = (minValue = min, maxValue = max) => {
    const lo = minValue.trim() === "" ? undefined : Number(minValue);
    const hi = maxValue.trim() === "" ? undefined : Number(maxValue);
    if ((lo !== undefined && (!Number.isFinite(lo) || lo < 0)) || (hi !== undefined && (!Number.isFinite(hi) || hi < 0))) {
      setError("Enter whole dollar amounts, like 80000.");
      return;
    }
    if (lo !== undefined && hi !== undefined && lo > hi) {
      setError("Minimum can't be higher than maximum.");
      return;
    }
    setError("");
    onChange({ ...filters, minSalary: lo, maxSalary: hi });
    onApplied?.();
  };

  return (
    <div className="space-y-3">
      <p className="text-xs text-muted-foreground">Yearly pay in US dollars. Hourly pay is converted using 2,080 hours a year.</p>
      <div className="grid grid-cols-2 gap-2">
        <div>
          <label htmlFor={`${idPrefix}-min`} className="mb-1 block text-xs font-medium">
            Minimum
          </label>
          <Input
            id={`${idPrefix}-min`}
            inputMode="numeric"
            placeholder="$ 60,000"
            value={min}
            onChange={(e) => setMin(e.target.value.replace(/[^\d]/g, ""))}
            onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), apply())}
            aria-invalid={!!error}
            className="h-9"
          />
        </div>
        <div>
          <label htmlFor={`${idPrefix}-max`} className="mb-1 block text-xs font-medium">
            Maximum
          </label>
          <Input
            id={`${idPrefix}-max`}
            inputMode="numeric"
            placeholder="$ 150,000"
            value={max}
            onChange={(e) => setMax(e.target.value.replace(/[^\d]/g, ""))}
            onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), apply())}
            aria-invalid={!!error}
            className="h-9"
          />
        </div>
      </div>
      <FieldError>{error}</FieldError>
      <div className="flex flex-wrap gap-1.5">
        {[50000, 75000, 100000, 150000].map((v) => (
          <button
            key={v}
            type="button"
            onClick={() => {
              setMin(String(v));
              apply(String(v), max);
            }}
            className="rounded-full border border-border px-2.5 py-1 text-xs hover:border-primary hover:text-primary"
          >
            ${v / 1000}k+
          </button>
        ))}
      </div>
      <div className="flex justify-end gap-2">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => {
            setMin("");
            setMax("");
            setError("");
            onChange({ ...filters, minSalary: undefined, maxSalary: undefined });
            onApplied?.();
          }}
        >
          Clear
        </Button>
        <Button type="button" size="sm" onClick={() => apply()}>
          Apply
        </Button>
      </div>
    </div>
  );
}

interface Props {
  filters: SearchFilters;
  onChange: (next: SearchFilters) => void;
}

/** The inner controls for one filter group. Shared by the desktop popovers and the mobile sheet. */
export function FilterGroupContent({
  group,
  filters,
  onChange,
  idPrefix,
  onApplied,
}: Props & { group: FilterGroupKey; idPrefix: string; onApplied?: () => void }) {
  switch (group) {
    case "work":
      return (
        <div role="group" aria-label="Work type">
          {workArrangementOptions.map((v) => (
            <CheckboxRow
              key={v}
              id={`${idPrefix}-work-${v}`}
              label={workArrangementLabels[v]}
              checked={filters.workTypes.includes(v)}
              onChange={() => onChange({ ...filters, workTypes: toggle(filters.workTypes, v) })}
            />
          ))}
        </div>
      );
    case "salary":
      return <SalaryControl filters={filters} onChange={onChange} idPrefix={idPrefix} onApplied={onApplied} />;
    case "date":
      return (
        <div role="radiogroup" aria-label="Date posted">
          {datePostedOptions.map((v) => (
            <RadioRow
              key={v}
              name={`${idPrefix}-date`}
              id={`${idPrefix}-date-${v}`}
              label={datePostedLabels[v]}
              checked={filters.datePosted === v}
              onChange={() => {
                onChange({ ...filters, datePosted: v });
                onApplied?.();
              }}
            />
          ))}
        </div>
      );
    case "type":
      return (
        <div role="group" aria-label="Employment type">
          {employmentTypeOptions.map((v) => (
            <CheckboxRow
              key={v}
              id={`${idPrefix}-type-${v}`}
              label={employmentTypeLabels[v]}
              checked={filters.employmentTypes.includes(v)}
              onChange={() => onChange({ ...filters, employmentTypes: toggle(filters.employmentTypes, v) })}
            />
          ))}
        </div>
      );
    case "level":
      return (
        <div role="group" aria-label="Experience level">
          {experienceLevelOptions.map((v) => (
            <CheckboxRow
              key={v}
              id={`${idPrefix}-level-${v}`}
              label={experienceLevelLabels[v]}
              checked={filters.experienceLevels.includes(v)}
              onChange={() => onChange({ ...filters, experienceLevels: toggle(filters.experienceLevels, v) })}
            />
          ))}
        </div>
      );
    case "source":
      return (
        <div role="group" aria-label="Job source">
          {sourceOptions.map((v) => (
            <CheckboxRow
              key={v}
              id={`${idPrefix}-src-${v}`}
              label={sourceLabels[v]}
              checked={filters.sources.includes(v)}
              onChange={() => onChange({ ...filters, sources: toggle(filters.sources, v) })}
            />
          ))}
        </div>
      );
  }
}
