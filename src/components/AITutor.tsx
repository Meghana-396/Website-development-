import React, { useState, useRef, useEffect } from "react";
import { Send, Bot, User, Sparkles, MessageSquare, AlertCircle } from "lucide-react";
import Markdown from "react-markdown";
import { Message } from "../types";

interface AITutorProps {
  currentModule: string;
  currentCode: string;
}

const SUGGESTED_QUESTIONS = [
  "What is a standard HTML tag?",
  "How can I center a div using CSS?",
  "What's the difference between let and const?",
  "What is hosting and how does Netlify work?"
];

export default function AITutor({ currentModule, currentCode }: AITutorProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome-msg",
      role: "assistant",
      content: `Hello! I am your **Gemini AI Learning Coach**. 🎓 

Think of me as your patient, friendly peer who is here to guide you. Feel free to ask me anything about building websites, such as:
- "Can you explain what a class is?"
- "Why is my image not loading?"
- "What does margin actually do?"

What can I help you understand today?`,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSend = async (text: string) => {
    if (!text.trim() || isLoading) return;

    setErrorMsg(null);
    const userMsg: Message = {
      id: `user-${Date.now()}`,
      role: "user",
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    try {
      const chatHistory = [...messages, userMsg].map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const res = await fetch("/api/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: chatHistory,
          currentCode,
          currentModule,
        }),
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.error || "Failed to get response from Tutor.");
      }

      const data = await res.json();

      const assistantMsg: Message = {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        content: data.reply || "Sorry, I received an empty response. Please ask again!",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || "Something went wrong. Make sure your server is running and GEMINI_API_KEY is defined in the secrets.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-white border border-slate-200 rounded-xl overflow-hidden shadow-md">
      {/* Header */}
      <div className="flex justify-between items-center bg-slate-50 px-4 py-3 border-b border-slate-200">
        <div className="flex items-center space-x-2">
          <div className="bg-indigo-50 p-1.5 rounded-md border border-indigo-100">
            <Sparkles className="h-4 w-4 text-indigo-600" />
          </div>
          <div>
            <h3 className="font-sans font-semibold text-slate-800 text-sm">Gemini AI Tutor</h3>
            <p className="text-[10px] text-slate-500 font-mono">Friendly learning buddy</p>
          </div>
        </div>
        <div className="h-2 w-2 rounded-full bg-emerald-500"></div>
      </div>

      {/* Message List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#F8FAFC]">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start space-x-2.5 ${msg.role === "user" ? "flex-row-reverse space-x-reverse" : ""}`}
          >
            {/* Avatar */}
            <div
              className={`h-8 w-8 rounded-lg flex items-center justify-center border flex-shrink-0 ${
                msg.role === "assistant"
                  ? "bg-indigo-50 border-indigo-100 text-indigo-600"
                  : "bg-slate-100 border-slate-200 text-slate-600"
              }`}
            >
              {msg.role === "assistant" ? <Bot className="h-4 w-4" /> : <User className="h-4 w-4" />}
            </div>

            {/* Bubble */}
            <div
              className={`max-w-[85%] rounded-xl px-3.5 py-2.5 shadow-sm text-sm ${
                msg.role === "assistant"
                  ? "bg-white border border-slate-200 text-slate-800"
                  : "bg-indigo-600 text-white font-medium"
              }`}
            >
              <div
                className={`markdown-body space-y-2 leading-relaxed break-words ${
                  msg.role === "user" ? "text-slate-50 markdown-body-user" : "text-slate-800"
                }`}
              >
                <Markdown>{msg.content}</Markdown>
              </div>
              <div
                className={`text-[9px] mt-1.5 font-mono text-right select-none ${
                  msg.role === "user" ? "text-indigo-100/90" : "text-slate-400"
                }`}
              >
                {msg.timestamp}
              </div>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex items-start space-x-2.5">
            <div className="h-8 w-8 rounded-lg bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center flex-shrink-0">
              <Bot className="h-4 w-4 animate-bounce" />
            </div>
            <div className="bg-white border border-slate-200 rounded-xl px-4 py-3 shadow-sm">
              <div className="flex space-x-1.5 items-center">
                <div className="h-2 w-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></div>
                <div className="h-2 w-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></div>
                <div className="h-2 w-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></div>
              </div>
            </div>
          </div>
        )}

        {errorMsg && (
          <div className="bg-red-50 border border-red-100 text-red-800 rounded-lg p-3 text-xs flex items-start space-x-2 animate-pulse">
            <AlertCircle className="h-4 w-4 text-red-500 flex-shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Questions (only if chat is empty or just has welcome message) */}
      {messages.length <= 2 && !isLoading && (
        <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-200">
          <div className="flex items-center space-x-1 mb-1.5">
            <MessageSquare className="h-3 w-3 text-indigo-500" />
            <span className="text-[10px] text-slate-500 font-sans font-medium">Suggested topics:</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {SUGGESTED_QUESTIONS.map((q) => (
              <button
                key={q}
                onClick={() => handleSend(q)}
                className="text-[10px] bg-white hover:bg-indigo-50 hover:text-indigo-600 border border-slate-200 hover:border-indigo-200 text-slate-600 px-2.5 py-1 rounded-md transition text-left cursor-pointer shadow-sm"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend(input);
        }}
        className="p-3 bg-slate-50 border-t border-slate-200 flex items-center space-x-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask Gemini tutor a question..."
          className="flex-1 bg-white text-slate-800 border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-indigo-500 placeholder-slate-400 font-sans transition shadow-inner"
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={!input.trim() || isLoading}
          className="bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 disabled:bg-slate-100 disabled:text-slate-400 text-white p-2 rounded-lg transition shadow-sm"
        >
          <Send className="h-3.5 w-3.5" />
        </button>
      </form>
    </div>
  );
}
