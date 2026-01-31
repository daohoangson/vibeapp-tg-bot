import { anthropic } from "@ai-sdk/anthropic";
import { streamText } from "ai";
import { getSystemPrompt } from "@/lib/prompts";
import type { WindowId } from "@/lib/types";

export async function POST(req: Request) {
  const { messages, windowId } = await req.json();

  // Validate windowId
  const validWindowIds: WindowId[] = ["other-problem", "no-problem"];
  if (!validWindowIds.includes(windowId)) {
    return new Response("Invalid window ID", { status: 400 });
  }

  const systemPrompt = getSystemPrompt(windowId as WindowId);

  // Convert messages to the format expected by the AI SDK
  const formattedMessages = messages.map(
    (msg: { role: string; content: string }) => ({
      role: msg.role as "user" | "assistant",
      content: msg.content,
    })
  );

  const result = streamText({
    model: anthropic("claude-haiku-4-5-20251001"),
    system: systemPrompt,
    messages: formattedMessages,
  });

  return result.toTextStreamResponse();
}
