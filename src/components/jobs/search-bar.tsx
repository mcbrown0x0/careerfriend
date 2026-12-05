"use client";

import * as React from "react";
import { MapPin, Search, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { places } from "@/data/places";
import { DEFAULT_LOCATION } from "@/lib/search";
import { Button } from "@/components/ui/button";

interface SearchBarProps {
  initialQuery?: string;
  initialLocation?: string;
  onSearch: (query: string, location: string) => void;
  className?: string;
  idPrefix?: string;
}

const locationSuggestions = [
  DEFAULT_LOCATION,
  "Remote",
  ...Object.values(places).map((p) => `${p.city}, ${p.state}`),
];

export function SearchBar({ initialQuery = "", initialLocation = "", onSearch, className, idPrefix = "sb" }: SearchBarProps) {
  const [query, setQuery] = React.useState(initialQuery);
  const [location, setLocation] = React.useState(initialLocation || DEFAULT_LOCATION);

  // Stay in sync when the URL changes (back/forward, "clear search").
  React.useEffect(() => setQuery(initialQuery), [initialQuery]);
  React.useEffect(() => setLocation(initialLocation || DEFAULT_LOCATION), [initialLocation]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const loc = location.trim();
    onSearch(query.trim(), loc.toLowerCase() === DEFAULT_LOCATION.toLowerCase() ? "" : loc);
  };

  return (
    <form
      role="search"
      onSubmit={submit}
      className={cn(
        "flex w-full flex-col gap-1.5 rounded-lg border border-input bg-white p-1.5 md:flex-row md:items-stretch md:gap-0",
        "shadow-sm focus-within:border-primary focus-within:ring-1 focus-within:ring-primary",
        className,
      )}
    >
      <div className="relative flex min-w-0 flex-1 items-center rounded-md max-md:border max-md:border-input">
        <Search className="pointer-events-none absolute left-3 h-[18px] w-[18px] text-muted-foreground" aria-hidden="true" />
        <label htmlFor={`${idPrefix}-q`} className="sr-only">
          Job title, keywords, or company
        </label>
        <input
          id={`${idPrefix}-q`}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Job title, keywords, or company"
          autoComplete="off"
          className="h-10 w-full min-w-0 rounded-md bg-transparent pl-9 pr-8 text-[14px] placeholder:text-muted-foreground focus:outline-none [&::-webkit-search-cancel-button]:hidden"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear job search"
            className="absolute right-2 rounded p-1 text-muted-foreground hover:bg-secondary hover:text-foreground"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>

      <span aria-hidden="true" className="my-1.5 hidden w-px bg-border md:block" />

      <div className="relative flex min-w-0 flex-1 items-center rounded-md max-md:border max-md:border-input">
        <MapPin className="pointer-events-none absolute left-3 h-[18px] w-[18px] text-muted-foreground" aria-hidden="true" />
        <label htmlFor={`${idPrefix}-l`} className="sr-only">
          City, state, ZIP code, or remote
        </label>
        <input
          id={`${idPrefix}-l`}
          type="text"
          list={`${idPrefix}-places`}
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="City, state, ZIP code, or remote"
          autoComplete="off"
          className="h-10 w-full min-w-0 rounded-md bg-transparent pl-9 pr-8 text-[14px] placeholder:text-muted-foreground focus:outline-none"
        />
        <datalist id={`${idPrefix}-places`}>
          {locationSuggestions.map((s) => (
            <option key={s} value={s} />
          ))}
        </datalist>
        {location && (
          <button
            type="button"
            onClick={() => setLocation("")}
            aria-label="Clear location"
            className="absolute right-2 rounded p-1 text-muted-foreground hover:bg-secondary hover:text-foreground"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>

      <Button type="submit" className="h-10 md:ml-1 md:px-6">
        Search
      </Button>
    </form>
  );
}
