"use client";

import Link from "next/link";
import type { Window } from "@/lib/types";

interface ChatHeaderProps {
  window: Window;
}

export function ChatHeader({ window }: ChatHeaderProps) {
  return (
    <header className="sticky top-0 z-10 flex items-center gap-3 border-b border-stone-200 bg-stone-50 px-4 py-3">
      <Link
        href="/"
        className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-stone-200"
      >
        <svg
          className="h-5 w-5 text-stone-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 19l-7-7 7-7"
          />
        </svg>
      </Link>
      <div className="flex flex-1 items-center gap-2">
        <span className="text-xl">{window.icon}</span>
        <h1 className="font-semibold text-stone-800">{window.title}</h1>
      </div>
    </header>
  );
}
