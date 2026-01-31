"use client";

export default function GlobalError({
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
        <button
          onClick={reset}
          className="mt-4 rounded-lg bg-teal-600 px-4 py-2 text-white hover:bg-teal-700"
        >
          Thử lại
        </button>
      </div>
    </div>
  );
}
