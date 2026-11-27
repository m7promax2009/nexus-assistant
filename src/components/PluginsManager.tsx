"use client";

import React, { useState } from "react";
import {
  Boxes,
  Database,
  Shield,
  Cpu,
  Terminal,
  Activity,
  CheckCircle2,
  Sparkles,
  Bot,
  Play,
  Layers,
} from "lucide-react";

interface PluginItem {
  id: string;
  name: string;
  type: "skill" | "mcp" | "rag" | "core";
  description: string;
  status: "active" | "idle" | "ready";
  stats: string;
}

const PLUGINS: PluginItem[] = [
  {
    id: "obsidian-rag",
    name: "Obsidian Vault RAG Master",
    type: "rag",
    description: "Векторный RAG-поиск по 3,170+ заметкам и клиентским досье (KDV, Red Bull, Coca-Cola).",
    status: "active",
    stats: "3,170+ заметок // 1.4ms lookup",
  },
  {
    id: "decision-tree",
    name: "Decision Tree Expert",
    type: "skill",
    description: "Мгновенное принятие решений, взвешивание рисков и логический выбор.",
    status: "active",
    stats: "Scikit-Learn // Fast Reflexes",
  },
  {
    id: "macos-controller",
    name: "macOS Core Controller (AppleScript & Quartz)",
    type: "core",
    description: "Сворачивание окон, управление звуком, игровой режим, яркость и процессы Mac.",
    status: "active",
    stats: "Native Cocoa Bridge",
  },
  {
    id: "deploy-automation",
    name: "Deploy Automation (Vercel & Render)",
    type: "skill",
    description: "Автоматический CI/CD деплой фронтенда и бэкенда с проверкой работоспособности.",
    status: "ready",
    stats: "Zero-Downtime Pipeline",
  },
  {
    id: "security-audit",
    name: "Security & Env Sentry Audit",
    type: "skill",
    description: "Биометрический сенсор, блокировка экрана, аудит секретов и защита от взлома.",
    status: "active",
    stats: "Face & Voiceprint Verified",
  },
  {
    id: "e2e-playwright",
    name: "Playwright E2E Automation",
    type: "mcp",
    description: "Браузерная автоматизация, снятие снимков страниц и клики по веб-интерфейсам.",
    status: "ready",
    stats: "Chromium / WebKit Headless",
  },
  {
    id: "telegram-telethon",
    name: "Telegram MTProto Automation",
    type: "mcp",
    description: "Отправка сообщений, управление каналами и ботами через Telethon.",
    status: "active",
    stats: "aiogram 3.x / Telethon Active",
  },
  {
    id: "system-architect",
    name: "System Design & Mermaid Architect",
    type: "skill",
    description: "Генерация диаграмм архитектуры, потоков данных и технических спецификаций.",
    status: "ready",
    stats: "Mermaid.js Synthesizer",
  },
];

export function PluginsManager({ onTriggerSkill }: { onTriggerSkill?: (id: string) => void }) {
  const [selectedType, setSelectedType] = useState<string>("all");

  const filtered = selectedType === "all" ? PLUGINS : PLUGINS.filter((p) => p.type === selectedType);

  return (
    <div className="w-full flex flex-col gap-5 bg-slate-900/40 border border-cyan-500/20 rounded-2xl p-6 backdrop-blur-xl shadow-2xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 border-b border-cyan-500/10 gap-3">
        <div className="flex items-center gap-2">
          <Boxes className="w-5 h-5 text-cyan-400" />
          <div>
            <h2 className="text-sm font-semibold tracking-wider uppercase text-cyan-300">
              Нейронные Плагины, Навыки (Skills) & MCP Серверы
            </h2>
            <p className="text-xs text-slate-400">
              Все подключенные протоколы расширения интеллекта J.A.R.V.I.S.
            </p>
          </div>
        </div>

        {/* Filter Badges */}
        <div className="flex items-center gap-1.5 bg-slate-950/60 border border-slate-800 p-1 rounded-xl text-xs font-mono">
          {["all", "skill", "mcp", "rag", "core"].map((type) => (
            <button
              key={type}
              onClick={() => setSelectedType(type)}
              className={`px-3 py-1 rounded-lg uppercase tracking-wider text-[10px] transition-all ${
                selectedType === type
                  ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Plugins */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((plugin) => (
          <div
            key={plugin.id}
            className="flex flex-col justify-between p-4 rounded-xl bg-slate-950/60 border border-slate-800/80 hover:border-cyan-500/40 transition-all group"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="p-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-300">
                    {plugin.type === "rag" ? (
                      <Database className="w-4 h-4" />
                    ) : plugin.type === "mcp" ? (
                      <Cpu className="w-4 h-4" />
                    ) : plugin.type === "core" ? (
                      <Terminal className="w-4 h-4" />
                    ) : (
                      <Sparkles className="w-4 h-4" />
                    )}
                  </span>
                  <h3 className="text-xs font-bold text-slate-100 group-hover:text-cyan-300 transition-colors">
                    {plugin.name}
                  </h3>
                </div>

                <div className="flex items-center gap-1.5 text-[10px] font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-emerald-300 uppercase">{plugin.status}</span>
                </div>
              </div>

              <p className="text-[11px] text-slate-400 leading-relaxed mb-3">
                {plugin.description}
              </p>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-slate-900 text-[10px] font-mono text-slate-400">
              <span>{plugin.stats}</span>
              <button
                onClick={() => onTriggerSkill && onTriggerSkill(plugin.id)}
                className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 transition-colors"
              >
                <Play className="w-3 h-3" />
                <span>Запуск</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
