import { WindowCard } from "@/components/WindowCard";
import { AcceptanceLine } from "@/components/AcceptanceLine";
import { windows } from "@/lib/windows";

export default function Home() {
  const aboveLine = windows.filter((w) => !w.disabled);
  const belowLine = windows.filter((w) => w.disabled);

  return (
    <main className="flex min-h-screen flex-col items-center p-4">
      <div className="w-full max-w-[600px]">
        {/* Header */}
        <header className="mb-6 text-center">
          <h1 className="text-2xl font-bold text-teal-600">TG bot</h1>
          <p className="mt-1 text-sm text-stone-600">Coaching bot cho cha mẹ</p>
        </header>

        {/* Windows above acceptance line */}
        <div className="flex flex-col gap-3">
          {aboveLine.map((window) => (
            <WindowCard key={window.id} window={window} />
          ))}
        </div>

        {/* Acceptance line */}
        <AcceptanceLine />

        {/* Windows below acceptance line */}
        <div className="flex flex-col gap-3">
          {belowLine.map((window) => (
            <WindowCard key={window.id} window={window} />
          ))}
        </div>
      </div>
    </main>
  );
}
