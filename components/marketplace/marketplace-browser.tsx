"use client";

import { ChevronUp, Filter, LayoutGrid, List, Search, SearchX } from "lucide-react";
import { useState } from "react";

import { cn } from "@/lib/utils";

const durations = [
  { value: "", label: "-- All Durations --" },
  { value: "6", label: "6 Weeks" },
  { value: "12", label: "12 Weeks" },
  { value: "14", label: "14 Weeks" },
  { value: "15", label: "15 Weeks" },
];

const courseTypes = [
  { value: "", label: "All Types" },
  { value: "regular", label: "Regular Term" },
  { value: "modularized", label: "Modularized" },
];

export function MarketplaceBrowser() {
  const [query, setQuery] = useState("");
  const [courseType, setCourseType] = useState("");
  const [weeks, setWeeks] = useState("");
  const [view, setView] = useState<"grid" | "list">("grid");

  function clearFilters() {
    setQuery("");
    setCourseType("");
    setWeeks("");
  }

  return (
    <section className="mt-10">
      <div className="grid gap-8 lg:grid-cols-[306px_1fr]">
        <aside>
          <div className="mb-4 flex items-center justify-between">
            <h5 className="text-brand-ink flex items-center gap-2 text-[18px] font-bold">
              <Filter className="h-4 w-4" /> Filters
            </h5>
            <button
              type="button"
              onClick={clearFilters}
              className="text-brand-pink text-[14px] font-medium"
            >
              Clear
            </button>
          </div>

          <div className="mb-5 rounded-[10px] border border-[#e9ecef] bg-white">
            <div className="flex items-center justify-between border-b border-[#f0f0f0] px-5 py-4">
              <h6 className="text-brand-ink text-[16px] font-semibold">Search</h6>
              <ChevronUp className="h-4 w-4 text-[#6b7280]" />
            </div>
            <div className="p-5">
              <div className="flex">
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search templates..."
                  className="text-brand-ink focus:border-brand-purple h-10 min-w-0 flex-1 rounded-l-md border border-r-0 border-[#dee2e6] px-3 text-[14px] outline-none placeholder:text-[#adb5bd]"
                />
                <button
                  type="button"
                  aria-label="Search"
                  className="hover:bg-brand-pink flex h-10 w-10 items-center justify-center rounded-r-md bg-[#392c7d] text-white transition-colors"
                >
                  <Search className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="mb-5 rounded-[10px] border border-[#e9ecef] bg-white">
            <div className="flex items-center justify-between border-b border-[#f0f0f0] px-5 py-4">
              <h6 className="text-brand-ink text-[16px] font-semibold">Course Type</h6>
              <ChevronUp className="h-4 w-4 text-[#6b7280]" />
            </div>
            <div className="space-y-2 p-5">
              {courseTypes.map((type) => (
                <label
                  key={type.value}
                  className="flex cursor-pointer items-center gap-2 text-[14px] text-[#6b7280]"
                >
                  <input
                    type="radio"
                    name="course_type"
                    checked={courseType === type.value}
                    onChange={() => setCourseType(type.value)}
                    className="accent-brand-pink h-4 w-4"
                  />
                  {type.label}
                </label>
              ))}
            </div>
          </div>

          <div className="rounded-[10px] border border-[#e9ecef] bg-white">
            <div className="flex items-center justify-between border-b border-[#f0f0f0] px-5 py-4">
              <h6 className="text-brand-ink text-[16px] font-semibold">
                Duration (Weeks)
              </h6>
              <ChevronUp className="h-4 w-4 text-[#6b7280]" />
            </div>
            <div className="p-5">
              <select
                value={weeks}
                onChange={(event) => setWeeks(event.target.value)}
                className="focus:border-brand-purple h-10 w-full rounded-md border border-[#dee2e6] px-3 text-[14px] text-[#6b7280] outline-none"
              >
                {durations.map((duration) => (
                  <option key={duration.value} value={duration.value}>
                    {duration.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </aside>

        <div>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-[15px] font-medium text-[#6b7280]">
              Showing 0 course units
            </p>
            <div className="flex items-center gap-2">
              <div className="flex gap-1">
                <button
                  type="button"
                  aria-label="Grid view"
                  onClick={() => setView("grid")}
                  className={cn(
                    "flex h-9 w-9 items-center justify-center rounded-md transition-colors",
                    view === "grid"
                      ? "bg-brand-pink text-white"
                      : "bg-white text-[#6b7280]",
                  )}
                >
                  <LayoutGrid className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="List view"
                  onClick={() => setView("list")}
                  className={cn(
                    "flex h-9 w-9 items-center justify-center rounded-md transition-colors",
                    view === "list"
                      ? "bg-brand-pink text-white"
                      : "bg-white text-[#6b7280]",
                  )}
                >
                  <List className="h-4 w-4" />
                </button>
              </div>
              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#adb5bd]" />
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search"
                  className="focus:border-brand-purple h-10 w-[212px] rounded-md border border-[#dee2e6] bg-white pr-3 pl-9 text-[14px] outline-none"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center py-16 text-center">
            <SearchX className="h-20 w-20 text-[#9aa3af]" strokeWidth={1.4} />
            <h3 className="text-brand-ink mt-5 text-[22px] font-semibold">
              No learning plans found
            </h3>
            <p className="mt-2 text-[15px] text-[#6b7280]">
              Try adjusting your filters or search query.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-6 inline-flex h-[46px] items-center justify-center rounded-[24px] border-[1.5px] border-[#392c7d] px-6 text-[15px] font-semibold text-[#392c7d] transition-colors hover:bg-[#392c7d] hover:text-white"
            >
              Reset Filters
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
