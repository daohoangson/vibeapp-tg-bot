"use client";

import { useParams } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import { ChatHeader } from "@/components/ChatHeader";
import { SkillsSummary } from "@/components/SkillsSummary";
import { ChatMessage } from "@/components/ChatMessage";
import { ChatInput } from "@/components/ChatInput";
import { getWindowById, getWindowSkills } from "@/lib/windows";
import type { Message, WindowId } from "@/lib/types";

export default function ChatPage() {
  const params = useParams();
  const windowId = params.windowId as WindowId;
  const window = getWindowById(windowId);
  const skills = getWindowSkills(windowId);

  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async (content: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content,
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMessage],
          windowId,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to send message");
      }

      const reader = response.body?.getReader();
      if (!reader) throw new Error("No reader available");

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "",
      };

      setMessages((prev) => [...prev, assistantMessage]);

      const decoder = new TextDecoder();
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        // Parse SSE data
        const lines = chunk.split("\n");
        for (const line of lines) {
          if (line.startsWith("0:")) {
            // Text chunk format from Vercel AI SDK
            const text = JSON.parse(line.slice(2));
            setMessages((prev) => {
              const updated = [...prev];
              const last = updated[updated.length - 1];
              if (last.role === "assistant") {
                last.content += text;
              }
              return updated;
            });
          }
        }
      }
    } catch (error) {
      console.error("Error sending message:", error);
      // Add error message
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: "Xin lỗi, đã có lỗi xảy ra. Vui lòng thử lại.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!window || !skills) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-stone-600">Không tìm thấy cửa sổ này</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-stone-100">
      <div className="mx-auto flex w-full max-w-[600px] flex-1 flex-col">
        <ChatHeader window={window} />
        <SkillsSummary
          key={messages.length > 0 ? "collapsed" : "expanded"}
          skills={skills}
          autoCollapsed={messages.length > 0}
        />

        {/* Chat messages */}
        <div className="flex-1 space-y-4 overflow-y-auto p-4">
          {messages.length === 0 && (
            <p className="text-center text-sm text-stone-500">
              Nhập tình huống hoặc câu con nói để được phân tích và gợi ý cách
              phản hồi.
            </p>
          )}
          {messages.map((message) => (
            <ChatMessage key={message.id} message={message} />
          ))}
          {isLoading && messages[messages.length - 1]?.role === "user" && (
            <div className="flex justify-start">
              <div className="rounded-2xl bg-white px-4 py-2 shadow-sm">
                <div className="flex gap-1">
                  <span className="h-2 w-2 animate-bounce rounded-full bg-stone-400"></span>
                  <span className="h-2 w-2 animate-bounce rounded-full bg-stone-400 [animation-delay:0.1s]"></span>
                  <span className="h-2 w-2 animate-bounce rounded-full bg-stone-400 [animation-delay:0.2s]"></span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <ChatInput onSend={handleSend} disabled={isLoading} />
      </div>
    </div>
  );
}
