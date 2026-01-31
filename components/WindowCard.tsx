"use client";

import Link from "next/link";
import type { Window } from "@/lib/types";

interface WindowCardProps {
  window: Window;
}

const colorClasses: Record<
  string,
  { bg: string; border: string; text: string }
> = {
  blue: {
    bg: "bg-blue-50 hover:bg-blue-100",
    border: "border-blue-200",
    text: "text-blue-700",
  },
  green: {
    bg: "bg-green-50 hover:bg-green-100",
    border: "border-green-200",
    text: "text-green-700",
  },
  orange: {
    bg: "bg-orange-50",
    border: "border-orange-200",
    text: "text-orange-700",
  },
  purple: {
    bg: "bg-purple-50",
    border: "border-purple-200",
    text: "text-purple-700",
  },
};

export function WindowCard({ window }: WindowCardProps) {
  const colors = colorClasses[window.color] || colorClasses.blue;

  const content = (
    <div
      className={`flex items-center gap-4 rounded-xl border-2 p-4 transition-colors ${colors.bg} ${colors.border} ${window.disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer"}`}
    >
      <span className="text-3xl">{window.icon}</span>
      <div className="flex-1">
        <h2 className={`font-semibold ${colors.text}`}>{window.title}</h2>
        <p className="text-sm text-stone-600">
          {window.disabled ? "Coming soon..." : window.description}
        </p>
      </div>
      {!window.disabled && (
        <svg
          className={`h-5 w-5 ${colors.text}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 5l7 7-7 7"
          />
        </svg>
      )}
    </div>
  );

  if (window.disabled) {
    return content;
  }

  return <Link href={`/chat/${window.id}`}>{content}</Link>;
}
