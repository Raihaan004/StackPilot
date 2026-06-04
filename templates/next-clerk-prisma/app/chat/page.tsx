"use client";

import { useAuth } from "@clerk/nextjs";
import { useState } from "react";
import { MessageSquare, Send, Bot, User } from "lucide-react";
import { cn } from "@/lib/utils";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function ChatPage() {
  const { userId } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input || isLoading) return;

    try {
      setIsLoading(true);
      const userMessage: Message = { role: "user", content: input };
      const newMessages = [...messages, userMessage];
      setMessages(newMessages);
      setInput("");

      const response = await fetch("/api/chat", {
        method: "POST",
        body: JSON.stringify({ messages: newMessages }),
      });

      if (!response.ok) throw new Error("Failed to get response");

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      let assistantMessage = "";

      if (reader) {
        setMessages((prev) => [...prev, { role: "assistant", content: "" }]);
        
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          const chunk = decoder.decode(value);
          assistantMessage += chunk;
          
          setMessages((prev) => {
            const lastMessage = prev[prev.length - 1];
            if (lastMessage.role === "assistant") {
              return [
                ...prev.slice(0, -1),
                { ...lastMessage, content: assistantMessage },
              ];
            }
            return prev;
          });
        }
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)]">
      <div className="flex items-center gap-x-3 px-4 lg:px-8 mb-8">
        <div className="p-2 w-fit rounded-md bg-violet-500/10 text-violet-500">
          <MessageSquare className="w-8 h-8" />
        </div>
        <div>
          <h2 className="text-3xl font-bold">AI Chat</h2>
          <p className="text-sm text-muted-foreground">
            Our most advanced conversation model.
          </p>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto px-4 lg:px-8 space-y-4">
        {messages.length === 0 && !isLoading && (
          <div className="h-full flex flex-col items-center justify-center opacity-50">
            <Bot className="w-20 h-20 mb-4" />
            <p>Ready to help you build something great.</p>
          </div>
        )}
        {messages.map((message, index) => (
          <div 
            key={index} 
            className={cn(
              "p-4 w-full flex items-start gap-x-4 rounded-lg",
              message.role === "user" ? "bg-white border border-black/10 dark:bg-zinc-800" : "bg-muted dark:bg-zinc-900"
            )}
          >
            {message.role === "user" ? <User /> : <Bot />}
            <p className="text-sm whitespace-pre-wrap">{message.content}</p>
          </div>
        ))}
      </div>

      <div className="px-4 lg:px-8 mt-4">
        <form 
          onSubmit={onSubmit}
          className="rounded-lg border w-full p-4 px-3 md:px-6 focus-within:shadow-sm grid grid-cols-12 gap-2 bg-white dark:bg-zinc-800"
        >
          <input
            className="col-span-12 lg:col-span-10 border-0 outline-none focus-visible:ring-0 focus-visible:ring-transparent dark:bg-zinc-800"
            disabled={isLoading}
            placeholder="How do I calculate the area of a circle?"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button 
            className="col-span-12 lg:col-span-2 w-full bg-violet-500 hover:bg-violet-600 text-white p-2 rounded-lg flex items-center justify-center disabled:opacity-50"
            type="submit"
            disabled={isLoading}
          >
            {isLoading ? "Generating..." : <Send className="w-4 h-4" />}
          </button>
        </form>
      </div>
    </div>
  );
}
