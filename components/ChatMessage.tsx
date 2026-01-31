import type { Message } from "@/lib/types";

interface ChatMessageProps {
  message: Message;
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[85%] rounded-2xl px-4 py-2 ${
          isUser
            ? "bg-teal-600 text-white"
            : "bg-white text-stone-800 shadow-sm"
        }`}
      >
        {isUser ? (
          <p className="whitespace-pre-wrap">{message.content}</p>
        ) : (
          <div className="prose prose-sm prose-stone max-w-none">
            <MessageContent content={message.content} />
          </div>
        )}
      </div>
    </div>
  );
}

function MessageContent({ content }: { content: string }) {
  // Simple markdown-like parsing for AI responses
  const lines = content.split("\n");
  const elements: React.ReactNode[] = [];

  lines.forEach((line, index) => {
    if (line.startsWith("**") && line.endsWith("**")) {
      // Bold heading
      elements.push(
        <p key={index} className="mt-2 font-semibold first:mt-0">
          {line.slice(2, -2)}
        </p>
      );
    } else if (line.startsWith("**") && line.includes(":**")) {
      // Bold label with content
      const match = line.match(/^\*\*(.+?):\*\*\s*(.*)$/);
      if (match) {
        elements.push(
          <p key={index} className="mt-2 first:mt-0">
            <strong>{match[1]}:</strong> {match[2]}
          </p>
        );
      } else {
        elements.push(
          <p key={index} className="mt-1">
            {line}
          </p>
        );
      }
    } else if (line.trim() === "") {
      // Skip empty lines (spacing handled by mt-2)
    } else {
      elements.push(
        <p key={index} className="mt-1 first:mt-0">
          {line}
        </p>
      );
    }
  });

  return <>{elements}</>;
}
