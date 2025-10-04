"use client";
import { useEffect, useRef, useState } from "react";

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: "system" | "user" | "assistant"; content: string }[]>([
    {
      role: "system",
      content:
        "Welcome to GigFlow — India's first AI Freelancing Hub. I can help you sign in, find AI talent, set budgets, or draft an agreement.",
    },
  ]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  function handleSend(text: string) {
    if (!text.trim()) return;
    setMessages((prev) => [...prev, { role: "user", content: text }]);
    // Simple canned responses for MVP
    const reply =
      text.toLowerCase().includes("login") || text.toLowerCase().includes("sign")
        ? "Use the Sign in button, then choose your role: Client, Freelancer, or Business Guide."
        : text.toLowerCase().includes("budget")
        ? "For budget planning, open Startup Guidance and enter your budget to get a recommended tech stack and team."
        : text.toLowerCase().includes("agreement")
        ? "Create a project from a freelancer profile. You'll then generate an agreement with scope, milestones, and documentation visible to both parties."
        : "I can help with: finding talent, setting budgets, drafting agreements, or editing your profile.";
    setTimeout(() => setMessages((prev) => [...prev, { role: "assistant", content: reply }]), 300);
  }

  return (
    <>
      <button
        onClick={() => setOpen((v) => !v)}
        className="fixed bottom-5 right-5 z-40 rounded-full bg-emerald-600 text-white w-14 h-14 shadow-lg hover:bg-emerald-700"
        aria-label="Open chatbot"
      >
        💬
      </button>
      {open && (
        <div className="fixed bottom-24 right-5 z-40 w-80 rounded-xl border border-black/10 bg-white shadow-xl overflow-hidden">
          <div className="px-3 py-2 text-sm font-medium bg-emerald-600 text-white">GigFlow Assistant</div>
          <div className="p-3 h-64 overflow-y-auto flex flex-col gap-2 text-sm">
            {messages.map((m, i) => (
              <div key={i} className={m.role === "user" ? "text-right" : "text-left"}>
                <div
                  className={
                    "inline-block px-3 py-2 rounded-lg " +
                    (m.role === "user"
                      ? "bg-emerald-100 text-emerald-900"
                      : m.role === "assistant"
                      ? "bg-gray-100 text-gray-900"
                      : "bg-white text-gray-500")
                  }
                >
                  {m.content}
                </div>
              </div>
            ))}
          </div>
          <form
            className="p-2 flex gap-2 border-t border-black/5"
            onSubmit={(e) => {
              e.preventDefault();
              handleSend(inputRef.current?.value || "");
              if (inputRef.current) inputRef.current.value = "";
            }}
          >
            <input ref={inputRef} className="flex-1 rounded-md border border-black/10 px-2 py-1 text-sm outline-none" placeholder="Ask for help..." />
            <button className="px-3 py-1 rounded-md bg-emerald-600 text-white text-sm hover:bg-emerald-700">Send</button>
          </form>
        </div>
      )}
    </>
  );
}
