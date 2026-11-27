"use client";

import React, { useState } from "react";
import { Mic, MicOff, Send, Volume2, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

interface Message {
  role: "user" | "jarvis";
  text: string;
  timestamp: string;
}

interface VoiceControllerProps {
  isListening: boolean;
  setIsListening: (val: boolean) => void;
  isSpeaking: boolean;
  onSendQuery: (text: string) => Promise<string>;
}

export function VoiceController({
  isListening,
  setIsListening,
  isSpeaking,
  onSendQuery,
}: VoiceControllerProps) {
  const [inputText, setInputText] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "jarvis",
      text: "К вашим услугам, сэр. Когнитивное ядро Gemini 3.8 Flash High активно и готово к работе.",
      timestamp: "22:00",
    },
  ]);
  const [loading, setLoading] = useState(false);

  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const query = inputText.trim();
    if (!query || loading) return;

    setInputText("");
    const timeStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    setMessages((prev) => [...prev, { role: "user", text: query, timestamp: timeStr }]);

    setLoading(true);
    try {
      const response = await onSendQuery(query);
      setMessages((prev) => [
        ...prev,
        {
          role: "jarvis",
          text: response,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    } catch (err: any) {
      setMessages((prev) => [
        ...prev,
        {
          role: "jarvis",
          text: `Ошибка: ${err?.message || "Не удалось связаться с когнитивным ядром"}`,
          timestamp: timeStr,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const toggleMic = async () => {
    try {
      const next = !isListening;
      setIsListening(next);
      if (next) {
        await fetch("/api/assistant", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "listen", loop: true }),
        });
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="w-full flex flex-col h-[520px] bg-slate-900/40 border border-cyan-500/20 rounded-2xl p-5 backdrop-blur-xl shadow-2xl">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-cyan-500/10">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-cyan-400" />
          <h2 className="text-sm font-semibold tracking-wider uppercase text-cyan-300">
            Нейронный Диалог & Команды
          </h2>
        </div>
        <div className="flex items-center gap-2">
          {/* Simulated Wave Bars */}
          <div className="flex items-center gap-1 h-5 px-3 bg-cyan-950/30 rounded-full border border-cyan-500/20">
            {[0.4, 0.8, 1.2, 0.6, 0.9, 0.5, 1.0].map((delay, i) => (
              <motion.div
                key={i}
                animate={{
                  height: isSpeaking ? [4, 16, 6, 18, 4] : isListening ? [4, 12, 4] : 4,
                }}
                transition={{
                  duration: 0.8,
                  repeat: Infinity,
                  delay: delay * 0.2,
                  ease: "easeInOut",
                }}
                className={`w-1 rounded-full ${
                  isSpeaking ? "bg-amber-400" : isListening ? "bg-cyan-400" : "bg-cyan-800"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Message Stream */}
      <div className="flex-1 overflow-y-auto py-4 space-y-3.5 pr-2">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex flex-col ${
              msg.role === "user" ? "items-end" : "items-start"
            }`}
          >
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs leading-relaxed ${
                msg.role === "user"
                  ? "bg-cyan-600/20 text-cyan-100 border border-cyan-500/30 rounded-tr-none"
                  : "bg-slate-950/70 text-slate-200 border border-slate-800/80 rounded-tl-none shadow-lg"
              }`}
            >
              <div className="flex items-center justify-between gap-4 mb-1 text-[10px] text-slate-400 font-mono">
                <span className="font-bold text-cyan-400">
                  {msg.role === "user" ? "DADAJONIM" : "J.A.R.V.I.S."}
                </span>
                <span>{msg.timestamp}</span>
              </div>
              <p className="whitespace-pre-wrap">{msg.text}</p>
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex items-center gap-2 text-xs text-cyan-400 font-mono italic">
            <Volume2 className="w-3.5 h-3.5 animate-spin" />
            <span>Джарвис анализирует запрос (Gemini 3.8 Flash)...</span>
          </div>
        )}
      </div>

      {/* Input Controls */}
      <form onSubmit={handleSend} className="pt-3 border-t border-cyan-500/10 flex items-center gap-3">
        <button
          type="button"
          onClick={toggleMic}
          className={`p-3 rounded-xl border transition-all ${
            isListening
              ? "bg-red-500/20 border-red-500/50 text-red-300 animate-pulse"
              : "bg-cyan-500/10 border-cyan-500/30 text-cyan-300 hover:bg-cyan-500/20"
          }`}
          title={isListening ? "Остановить прослушивание" : "Включить микрофон (Cmd+E)"}
        >
          {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
        </button>

        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Спросите или скомандуйте (на узбекском или русском)..."
          className="flex-1 bg-slate-950/60 border border-slate-800 focus:border-cyan-500/50 rounded-xl px-4 py-2.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none transition-colors"
        />

        <button
          type="submit"
          disabled={loading || !inputText.trim()}
          className="p-3 bg-gradient-to-r from-cyan-600 to-cyan-500 hover:from-cyan-500 hover:to-cyan-400 text-slate-950 rounded-xl font-bold transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-lg shadow-cyan-500/20"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
