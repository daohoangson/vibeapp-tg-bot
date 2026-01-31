"use client";

import { useState } from "react";
import type { WindowSkills } from "@/lib/types";

interface SkillsSummaryProps {
  skills: WindowSkills;
  autoCollapsed?: boolean;
}

export function SkillsSummary({
  skills,
  autoCollapsed = false,
}: SkillsSummaryProps) {
  const [isExpanded, setIsExpanded] = useState(!autoCollapsed);

  return (
    <div className="border-b border-stone-200 bg-white">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex w-full items-center justify-between px-4 py-3 text-left hover:bg-stone-50"
      >
        <div className="flex flex-wrap gap-2">
          {skills.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-teal-100 px-3 py-1 text-xs font-medium text-teal-700"
            >
              {tag}
            </span>
          ))}
        </div>
        <svg
          className={`h-5 w-5 text-stone-500 transition-transform ${isExpanded ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {isExpanded && (
        <div className="space-y-3 px-4 pb-4">
          {/* Should Do */}
          <div>
            <h3 className="mb-1 flex items-center gap-1 text-xs font-medium text-green-700">
              <span>✅</span> Nên làm
            </h3>
            <ul className="space-y-1">
              {skills.shouldDo.map((item) => (
                <li key={item} className="text-sm text-stone-600">
                  • {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Should Avoid */}
          <div>
            <h3 className="mb-1 flex items-center gap-1 text-xs font-medium text-red-700">
              <span>❌</span> Tránh
            </h3>
            <ul className="space-y-1">
              {skills.shouldAvoid.map((item) => (
                <li key={item} className="text-sm text-stone-600">
                  • {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
