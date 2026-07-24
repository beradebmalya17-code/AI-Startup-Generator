"use client";

import { useState } from "react";

export default function ChatPage() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "👋 Hi! I'm your AI Startup Assistant. How can I help you today?",
    },
  ]);

  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input.trim()) return;

    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        content: input,
      },
      {
        role: "assistant",
        content: "Thinking... 🤖",
      },
    ]);

    setInput("");
  };

  return (
    <main className="flex h-screen bg-slate-950 text-white">

      {/* Sidebar */}
      <aside className="w-64 border-r border-slate-800 bg-slate-900 p-5">
        <h1 className="text-2xl font-bold">🤖 AI Chatbot</h1>

        <button className="mt-6 w-full rounded-lg bg-blue-600 p-3 hover:bg-blue-700">
          + New Chat
        </button>
      </aside>

      {/* Chat Area */}
      <section className="flex flex-1 flex-col">

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-8 space-y-6">

          {messages.map((msg, index) => (
            <div
              key={index}
              className={`max-w-3xl rounded-xl p-4 ${
                msg.role === "user"
                  ? "ml-auto bg-blue-600"
                  : "bg-slate-800"
              }`}
            >
              <strong>
                {msg.role === "user" ? "You" : "AI"}
              </strong>

              <p className="mt-2">{msg.content}</p>
            </div>
          ))}

        </div>

        {/* Input */}
        <div className="border-t border-slate-800 p-6">

          <div className="flex gap-4">

            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your message..."
              className="flex-1 rounded-xl bg-slate-800 p-4 outline-none"
              onKeyDown={(e) => {
                if (e.key === "Enter") sendMessage();
              }}
            />

            <button
              onClick={sendMessage}
              className="rounded-xl bg-blue-600 px-8 hover:bg-blue-700"
            >
              Send
            </button>

          </div>

        </div>

      </section>

    </main>
  );
}