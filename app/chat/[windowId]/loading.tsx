export default function ChatLoading() {
  return (
    <div className="flex min-h-screen flex-col bg-stone-100">
      <div className="mx-auto flex w-full max-w-[600px] flex-1 flex-col">
        {/* Header skeleton */}
        <div className="sticky top-0 z-10 flex items-center gap-3 border-b border-stone-200 bg-stone-50 px-4 py-3">
          <div className="h-8 w-8 animate-pulse rounded-full bg-stone-200"></div>
          <div className="h-6 w-32 animate-pulse rounded bg-stone-200"></div>
        </div>

        {/* Skills skeleton */}
        <div className="border-b border-stone-200 bg-white px-4 py-3">
          <div className="flex gap-2">
            <div className="h-6 w-20 animate-pulse rounded-full bg-stone-200"></div>
            <div className="h-6 w-24 animate-pulse rounded-full bg-stone-200"></div>
          </div>
        </div>

        {/* Chat area skeleton */}
        <div className="flex-1 p-4">
          <div className="mx-auto h-4 w-48 animate-pulse rounded bg-stone-200"></div>
        </div>

        {/* Input skeleton */}
        <div className="sticky bottom-0 border-t border-stone-200 bg-white p-4">
          <div className="flex items-center gap-2">
            <div className="h-10 flex-1 animate-pulse rounded-xl bg-stone-200"></div>
            <div className="h-10 w-10 animate-pulse rounded-full bg-stone-200"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
