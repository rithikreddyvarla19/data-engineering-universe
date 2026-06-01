"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";

import { Input } from "@/components/ui/input";
import { learningItems } from "@/lib/lesson-content";

export function LearningSearch() {
  const [query, setQuery] = useState("");
  const results = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    const source = learningItems.filter((item) => item.kind !== "module");

    if (!trimmed) {
      return source.slice(0, 8);
    }

    return source
      .filter((item) =>
        [item.title, item.summary, item.trackTitle, item.moduleTitle, item.kind]
          .join(" ")
          .toLowerCase()
          .includes(trimmed)
      )
      .slice(0, 12);
  }, [query]);

  return (
    <div className="space-y-3">
      <label className="relative block">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="pl-9"
          placeholder="Search lessons, labs, projects"
        />
      </label>
      <div className="space-y-2">
        {results.map((item) => (
          <Link key={item.route} href={item.route} className="block rounded-lg border border-border p-3 hover:bg-muted">
            <p className="text-sm font-medium">{item.title}</p>
            <p className="mt-1 text-xs text-muted-foreground">
              {item.trackTitle} / {item.moduleTitle}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
