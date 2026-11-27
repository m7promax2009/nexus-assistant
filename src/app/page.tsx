"use client";

import React, { useState, useEffect } from "react";
import { ParticleOrb } from "@/components/ParticleOrb";
import { ArcReactor } from "@/components/ArcReactor";
import { QuickActions } from "@/components/QuickActions";
import { PluginsManager } from "@/components/PluginsManager";
import { StyleCustomizer } from "@/components/StyleCustomizer";
import { TelemetryBar } from "@/components/TelemetryBar";
import { VoiceController } from "@/components/VoiceController";
import { WorkflowBuilder } from "@/components/WorkflowBuilder";
import { VisionInspector } from "@/components/VisionInspector";
import {
  Home,
  MessageSquare,
  Zap,
  Boxes,
  Palette,
  Maximize2,
  Minimize2,
  Mic,
  MicOff,
  Sparkles,
  Radio,
  SlidersHorizontal,
  Layers,
} from "lucide-react";

export default function AssistantDashboard() {
  const [activeTab, setActiveTab] = useState<"home" | "dialog" | "actions" | "plugins" | "styles" | "workflows">("home");
  const [isCompact, setIsCompact] = useState<boolean>(true);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const [statusText, setStatusText] = useState("Слушаю вас, сэр...");
  const [currentTheme, setCurrentTheme] = useState<"cyan" | "gold" | "violet" | "emerald">("cyan");
  const [visualizerType, setVisualizerType] = useState<"orb" | "reactor">("orb");

  // Read URL params if compact mode was requested (e.g. ?mode=compact)
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      if (params.get("mode") === "compact") {
        setIsCompact(true);
      }
    }
  }, []);

  const handleSendQuery = async (text: string): Promise<string> => {
    try {
      setIsThinking(true);
      setStatusText(`Думаю: "${text.slice(0, 30)}..."`);
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "query", text, speak: true }),
      });
      const data = await res.json();
      setIsThinking(false);
      setIsSpeaking(true);
      const answer = data.response || "Запрос выполнен, сэр.";
      setStatusText(answer.length > 50 ? answer.slice(0, 50) + "..." : answer);
      return answer;
    } catch (err: any) {
      setIsThinking(false);
      const errorMsg = `Ошибка связи: ${err?.message}`;
      setStatusText(errorMsg);
      return errorMsg;
    } finally {
      setTimeout(() => {
        setIsSpeaking(false);
        setStatusText("Слушаю вас, сэр...");
      }, 4000);
    }
  };

  const handleToggleMic = async () => {
    const next = !isListening;
    setIsListening(next);
    setStatusText(next ? "Слушаю вас, сэр..." : "Ожидание команды...");
    try {
      await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "listen", loop: next }),
      });
    } catch (err) {
      console.error(err);
    }
  };

  const handleExecuteScenario = async (cmd: string) => {
    setStatusText(`Выполняю: ${cmd}...`);
    await handleSendQuery(cmd);
  };

  return (
    <div
      className={`min-h-screen bg-[#06080d] text-slate-100 flex flex-col font-sans transition-all selection:bg-cyan-500/30 selection:text-cyan-200 ${
        currentTheme === "gold"
          ? "selection:bg-amber-500/30 selection:text-amber-200"
          : currentTheme === "violet"
          ? "selection:bg-purple-500/30 selection:text-purple-200"
          : currentTheme === "emerald"
          ? "selection:bg-emerald-500/30 selection:text-emerald-200"
          : ""
      }`}
    >
      {/* Top Telemetry Header (Visible on full mode) */}
      {!isCompact && <TelemetryBar />}

      {/* Main Container */}
      <main
        className={`flex-1 w-full mx-auto p-4 sm:p-6 flex flex-col items-center justify-center ${
          isCompact ? "max-w-xl" : "max-w-7xl"
        }`}
      >
        {/* Floating JARVIS Window Frame (Matching YouTube video / Screenshot) */}
        <div className="w-full rounded-3xl border border-cyan-500/20 bg-slate-950/80 backdrop-blur-2xl shadow-[0_0_60px_rgba(6,182,212,0.12)] overflow-hidden flex flex-col">
          {/* Window Titlebar */}
          <div className="flex items-center justify-between px-5 py-3 border-b border-cyan-500/10 bg-slate-950/60 select-none">
            <div className="flex items-center gap-2.5">
              <span className="w-3 h-3 rounded-full bg-red-500/80 hover:bg-red-400 cursor-pointer" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/80 hover:bg-yellow-400 cursor-pointer" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80 hover:bg-emerald-400 cursor-pointer" />
              <span className="ml-2 text-xs font-black tracking-widest text-slate-300 font-mono">
                JARVIS ASSISTANT
              </span>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-950/40 border border-cyan-500/20 text-[10px] font-mono text-cyan-400">
                <Radio className="w-3 h-3 animate-pulse" />
                <span>NEXUS 2.0 // GEMINI 3.8</span>
              </div>
              <button
                onClick={() => setIsCompact(!isCompact)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900 transition-colors"
                title={isCompact ? "Развернуть на весь экран" : "Компактный режим (Виджет)"}
              >
                {isCompact ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Window Body: Left Sidebar + Center Workspace */}
          <div className="flex flex-col sm:flex-row flex-1 min-h-[580px]">
            {/* Left Sleek Navigation Sidebar */}
            <aside className="sm:w-16 border-b sm:border-b-0 sm:border-r border-cyan-500/10 bg-slate-950/40 flex sm:flex-col items-center justify-between sm:justify-start py-3 sm:py-5 px-3 sm:px-0 gap-2 shrink-0">
              <div className="flex sm:flex-col items-center gap-2">
                {[
                  { id: "home", label: "Главная (Визуализатор)", icon: Home },
                  { id: "dialog", label: "Диалог & Чат", icon: MessageSquare },
                  { id: "actions", label: "Сценарии & Автоматизация", icon: Zap },
                  { id: "plugins", label: "Плагины, Навыки & MCP", icon: Boxes },
                  { id: "styles", label: "Стили & Темы", icon: Palette },
                  { id: "workflows", label: "Макросы", icon: Layers },
                ].map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveTab(item.id as any)}
                      title={item.label}
                      className={`p-3 rounded-xl transition-all relative group ${
                        isActive
                          ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-lg shadow-cyan-500/15"
                          : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/60"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {/* Active indicator bar */}
                      {isActive && (
                        <span className="hidden sm:block absolute left-0 top-2 bottom-2 w-0.5 bg-cyan-400 rounded-r" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Mic shortcut toggle at bottom of sidebar */}
              <div className="sm:mt-auto">
                <button
                  onClick={handleToggleMic}
                  className={`p-3 rounded-xl border transition-all ${
                    isListening
                      ? "bg-red-500/20 border-red-500/50 text-red-300 animate-pulse"
                      : "bg-cyan-500/10 border-cyan-500/20 text-cyan-400 hover:bg-cyan-500/20"
                  }`}
                  title={isListening ? "Остановить микрофон" : "Включить микрофон (Cmd+E)"}
                >
                  {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                </button>
              </div>
            </aside>

            {/* Main Content Area */}
            <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between overflow-y-auto">
              {/* TAB 1: HOME (3D PARTICLE SPHERE & COMPACT HUD) */}
              {activeTab === "home" && (
                <div className="flex flex-col items-center justify-between flex-1 gap-6">
                  {/* Central Visualizer (3D Particle Orb or Arc Reactor) */}
                  <div className="flex-1 flex items-center justify-center py-4">
                    {visualizerType === "orb" ? (
                      <ParticleOrb
                        isListening={isListening}
                        isSpeaking={isSpeaking}
                        isThinking={isThinking}
                        statusText={statusText}
                        theme={currentTheme}
                        onClick={handleToggleMic}
                      />
                    ) : (
                      <div className="flex flex-col items-center">
                        <ArcReactor
                          isActive={true}
                          isListening={isListening}
                          isSpeaking={isSpeaking}
                          onClick={handleToggleMic}
                        />
                        <span className="mt-3 text-sm font-medium text-cyan-300">
                          {statusText}
                        </span>
                        <div className="mt-1 flex items-center gap-1.5 text-[11px] font-mono text-emerald-400">
                          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                          <span>• понял</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Quick Scenarios Row */}
                  <div className="w-full pt-4 border-t border-cyan-500/10">
                    <QuickActions onExecute={handleExecuteScenario} disabled={isThinking} />
                  </div>
                </div>
              )}

              {/* TAB 2: DIALOG & CHAT */}
              {activeTab === "dialog" && (
                <VoiceController
                  isListening={isListening}
                  setIsListening={setIsListening}
                  isSpeaking={isSpeaking}
                  onSendQuery={handleSendQuery}
                />
              )}

              {/* TAB 3: SCENARIOS & QUICK ACTIONS */}
              {activeTab === "actions" && (
                <div className="flex flex-col gap-6">
                  <div>
                    <h2 className="text-sm font-semibold tracking-wider uppercase text-cyan-300 mb-1">
                      Сценарии Быстрого Запуска
                    </h2>
                    <p className="text-xs text-slate-400">
                      Голосовые команды и макросы из видео (Игровой режим, Таймер, Свернуть окна, Сон)
                    </p>
                  </div>
                  <QuickActions onExecute={handleExecuteScenario} disabled={isThinking} />
                </div>
              )}

              {/* TAB 4: PLUGINS, SKILLS & MCPS */}
              {activeTab === "plugins" && (
                <PluginsManager
                  onTriggerSkill={(id) => {
                    if (id === "obsidian-rag") {
                      handleExecuteScenario("найди в обсидиане досье по проектам");
                    } else if (id === "macos-controller") {
                      handleExecuteScenario("сверни все окна");
                    } else {
                      handleExecuteScenario(`активируй протокол ${id}`);
                    }
                  }}
                />
              )}

              {/* TAB 5: STYLES & THEMES */}
              {activeTab === "styles" && (
                <StyleCustomizer
                  currentTheme={currentTheme}
                  onSelectTheme={setCurrentTheme}
                  visualizerType={visualizerType}
                  onSelectVisualizer={setVisualizerType}
                />
              )}

              {/* TAB 6: WORKFLOWS */}
              {activeTab === "workflows" && <WorkflowBuilder />}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      {!isCompact && (
        <footer className="mt-auto border-t border-cyan-500/10 py-3 px-6 text-center text-xs font-mono text-slate-500">
          NEXUS J.A.R.V.I.S. Core Engine v2.0 • Created specifically for Dadajonim (Shodiyor) • Apple Silicon Optimized
        </footer>
      )}
    </div>
  );
}
