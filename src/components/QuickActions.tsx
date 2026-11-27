"use client";

import React from "react";
import { Gamepad2, Timer, EyeOff, Music, Moon, Shield, FolderSearch, Volume2 } from "lucide-react";

interface QuickActionProps {
  onExecute: (commandText: string) => void;
  disabled?: boolean;
}

export function QuickActions({ onExecute, disabled = false }: QuickActionProps) {
  const actions = [
    {
      id: "gaming",
      label: "Игровой режим",
      sub: "Steam + Phonk + Оптимизация",
      command: "активируй игровой режим",
      icon: Gamepad2,
      color: "from-rose-500/20 to-red-500/10 border-rose-500/40 text-rose-300",
      glow: "hover:border-rose-400/80 hover:shadow-rose-500/20",
    },
    {
      id: "timer5",
      label: "Таймер на 5 минут",
      sub: "Обратный отсчет со звуком",
      command: "поставь таймер на 5 минут",
      icon: Timer,
      color: "from-amber-500/20 to-yellow-500/10 border-amber-500/40 text-amber-300",
      glow: "hover:border-amber-400/80 hover:shadow-amber-500/20",
    },
    {
      id: "minimize",
      label: "Свернуть все окна",
      sub: "Очистить рабочий стол macOS",
      command: "сверни все окна",
      icon: EyeOff,
      color: "from-cyan-500/20 to-blue-500/10 border-cyan-500/40 text-cyan-300",
      glow: "hover:border-cyan-400/80 hover:shadow-cyan-500/20",
    },
    {
      id: "music",
      label: "Включить Phonk",
      sub: "YouTube Night Drive Phonk",
      command: "включи phonk",
      icon: Music,
      color: "from-purple-500/20 to-indigo-500/10 border-purple-500/40 text-purple-300",
      glow: "hover:border-purple-400/80 hover:shadow-purple-500/20",
    },
    {
      id: "obsidian",
      label: "Obsidian Клиент KDV",
      sub: "RAG поиск досье в Vault",
      command: "найди в обсидиане клиента KDV",
      icon: FolderSearch,
      color: "from-emerald-500/20 to-teal-500/10 border-emerald-500/40 text-emerald-300",
      glow: "hover:border-emerald-400/80 hover:shadow-emerald-500/20",
    },
    {
      id: "sleep",
      label: "Режим сна",
      sub: "Усыпить дисплей и Mac",
      command: "переведи в режим сна",
      icon: Moon,
      color: "from-slate-700/30 to-slate-800/20 border-slate-700/60 text-slate-300",
      glow: "hover:border-slate-500/80 hover:shadow-slate-500/20",
    },
  ];

  return (
    <div className="w-full flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400">
          Быстрые Автоматизации // Сценарии из видео
        </h3>
        <span className="text-[10px] font-mono text-cyan-400/80">Один клик или голос</span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {actions.map((act) => {
          const Icon = act.icon;
          return (
            <button
              key={act.id}
              disabled={disabled}
              onClick={() => onExecute(act.command)}
              className={`flex flex-col items-start p-3.5 rounded-2xl bg-gradient-to-b border backdrop-blur-md transition-all duration-300 text-left shadow-lg disabled:opacity-50 disabled:cursor-not-allowed group ${act.color} ${act.glow}`}
            >
              <div className="flex items-center justify-between w-full mb-2">
                <Icon className="w-4 h-4 transition-transform group-hover:scale-110" />
                <span className="text-[9px] font-mono opacity-60">MAC</span>
              </div>
              <span className="text-xs font-bold text-white mb-0.5 leading-snug">
                {act.label}
              </span>
              <span className="text-[10px] text-slate-400 font-normal leading-tight line-clamp-1">
                {act.sub}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
