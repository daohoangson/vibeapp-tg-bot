"use client";

import Link from "next/link";

export default function ChatError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-stone-800">Đã có lỗi xảy ra</h1>
        <p className="mt-2 text-stone-600">
          {error.message || "Vui lòng thử lại sau."}
        </p>
        <div className="mt-4 flex justify-center gap-2">
          <button
            onClick={reset}
            className="rounded-lg bg-teal-600 px-4 py-2 text-white hover:bg-teal-700"
          >
            Thử lại
          </button>
          <Link
            href="/"
            className="rounded-lg border border-stone-300 px-4 py-2 text-stone-700 hover:bg-stone-100"
          >
            Về trang chủ
          </Link>
        </div>
      </div>
    </div>
  );
}
