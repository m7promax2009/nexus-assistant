"use client";

import React, { useState } from "react";
import { Play, Plus, Zap, CheckCircle2, Sliders, Layers } from "lucide-react";

interface Workflow {
  id: string;
  title: string;
  triggerPhrase: string;
  description: string;
  actions: string[];
  badge: string;
}

const DEFAULT_WORKFLOWS: Workflow[] = [
  {
    id: "work-session",
    title: "Сессия Разработки (Ishni boshladik)",
    triggerPhrase: "ishni boshladik / давай начнем",
    description: "Запуск VS Code, открытие проектов ZuhrStar/OsonBiznes, фоновый Lofi стрим на YouTube и утренний отчет.",
    actions: ["open_app: VS Code", "open_app: Chrome", "play_music: lofi hip hop live", "daily_briefing"],
    badge: "WORK",
  },
  {
    id: "security-lock",
    title: "Режим Стража (Himoyani yoq)",
    triggerPhrase: "himoya / xavfsizlik / я отойду",
    description: "Мгновенная блокировка экрана, постановка на биометрическую охрану, фотосъемка чужих лиц.",
    actions: ["manage_sentry: arm", "mute_sound", "lock_screen"],
    badge: "SECURITY",
  },
  {
    id: "media-youtube",
    title: "Медиа Центр YouTube",
    triggerPhrase: "shu narsani qo'y / buni qo'y",
    description: "Умное определение текущего окна браузера и мгновенный запуск первого видео в один клик.",
    actions: ["click_or_play_current_youtube"],
    badge: "MEDIA",
  },
  {
    id: "clean-desk",
    title: "Чистый Рабочий Стол",
    triggerPhrase: "hammasini yig' / сверни всё",
    description: "Мгновенное сворачивание всех открытых окон, очистка визуального шума и фокус.",
    actions: ["minimize_all_windows", "system_control: stats"],
    badge: "SYSTEM",
  },
];

export function WorkflowBuilder() {
  const [workflows, setWorkflows] = useState<Workflow[]>(DEFAULT_WORKFLOWS);
  const [runningId, setRunningId] = useState<string | null>(null);

  const executeWorkflow = async (wf: Workflow) => {
    setRunningId(wf.id);
    try {
      await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "query", text: wf.triggerPhrase }),
      });
    } catch (err) {
      console.error(err);
    } finally {
      setTimeout(() => setRunningId(null), 1500);
    }
  };

  return (
    <div className="w-full bg-slate-900/40 border border-cyan-500/20 rounded-2xl p-5 backdrop-blur-xl shadow-2xl">
      <div className="flex items-center justify-between pb-3 border-b border-cyan-500/10 mb-4">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-cyan-400" />
          <h2 className="text-sm font-semibold tracking-wider uppercase text-cyan-300">
            Пакеты Команд & Автоматизация (Сценарии)
          </h2>
        </div>
        <span className="text-[11px] font-mono text-slate-400">
          Активных макросов: <strong className="text-cyan-300">{workflows.length}</strong>
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {workflows.map((wf) => {
          const isRunning = runningId === wf.id;
          return (
            <div
              key={wf.id}
              className="bg-slate-950/60 border border-slate-800/80 hover:border-cyan-500/40 rounded-xl p-4 transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <h3 className="text-xs font-bold text-slate-100 group-hover:text-cyan-300 transition-colors">
                    {wf.title}
                  </h3>
                  <span className="text-[9px] font-mono uppercase px-2 py-0.5 rounded bg-cyan-950/60 border border-cyan-500/30 text-cyan-400">
                    {wf.badge}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed mb-3">
                  {wf.description}
                </p>

                <div className="text-[10px] font-mono text-slate-500 mb-3 bg-slate-900/70 p-2 rounded border border-slate-800">
                  <span className="text-cyan-400/80">Триггер: </span>
                  <code className="text-slate-300">"{wf.triggerPhrase}"</code>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-slate-800/60">
                <span className="text-[10px] font-mono text-slate-500">
                  {wf.actions.length} шага(ов)
                </span>

                <button
                  onClick={() => executeWorkflow(wf)}
                  disabled={isRunning}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    isRunning
                      ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                      : "bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30"
                  }`}
                >
                  {isRunning ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Выполняется...</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Запустить</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
