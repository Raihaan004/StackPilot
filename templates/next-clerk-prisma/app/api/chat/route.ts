import { openai } from "@/lib/openai";
import { db } from "@/lib/db";
import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const { messages } = await req.json();

    const response = await openai.chat.completions.create({
      model: "gpt-4-turbo-preview",
      stream: true,
      messages,
    });

    const stream = new ReadableStream({
      async start(controller) {
        let totalTokens = 0;
        for await (const chunk of response) {
          const content = chunk.choices[0]?.delta?.content || "";
          totalTokens += content.split(/\s+/).length; // Rough token estimation
          controller.enqueue(new TextEncoder().encode(content));
        }

        // Log usage to DB (Async, don't block response)
        // In a real app, you'd use a queue or more precise token counting
        db.usage.create({
          data: {
            organizationId: "default", // Should be user's active org
            type: "AI_CHAT_TOKENS",
            amount: totalTokens,
          }
        }).catch(err => console.error("Failed to log usage:", err));

        controller.close();
      },
    });

    return new Response(stream);
  } catch (error) {
    console.error("[CHAT_ERROR]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}
