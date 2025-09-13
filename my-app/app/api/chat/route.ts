import { google } from "@ai-sdk/google";
import { convertToModelMessages, streamText } from "ai";

import fs from "fs";
import path from "path";




export const maxDuration = 30;

export async function POST(req: Request) {
  const { messages } = await req.json();



   // ✅ Load Zerocostlift context from file
  const filePath = path.join(process.cwd(), "zerocostlift-data.txt");
  const zerocostliftContext = fs.readFileSync(filePath, "utf8");

  // ✅ Add context to last user message
  const userMessage = messages[messages.length - 1];
  const updatedMessage = {
    ...userMessage,
    content: `
Context: ${zerocostliftContext}

User: ${userMessage.content}

Answer ONLY using the context above. 
If the question is unrelated, reply: "I can only answer about Zerocostlift."
    `,
  };





  const result = streamText({
    model: google("gemini-2.0-flash"),
    messages: convertToModelMessages([...messages.slice(0, -1), updatedMessage]),
  });
  return result.toUIMessageStreamResponse();
}