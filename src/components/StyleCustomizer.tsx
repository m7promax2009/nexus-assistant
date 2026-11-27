"use client";

import React from "react";
import { Palette, Sparkles, Volume2, Sliders, Check } from "lucide-react";

interface StyleCustomizerProps {
  currentTheme: "cyan" | "gold" | "violet" | "emerald";
  onSelectTheme: (theme: "cyan" | "gold" | "violet" | "emerald") => void;
  visualizerType: "orb" | "reactor";
  onSelectVisualizer: (v: "orb" | "reactor") => void;
}

export function StyleCustomizer({
  currentTheme,
  onSelectTheme,
  visualizerType,
  onSelectVisualizer,
}: StyleCustomizerProps) {
  const themes = [
    {
      id: "cyan" as const,
      name: "Stark Cyan HUD",
      desc: "Классический голографический синий Джарвиса",
      bg: "bg-cyan-500",
      border: "border-cyan-400",
      glow: "shadow-cyan-500/30",
    },
    {
      id: "gold" as const,
      name: "Mark 85 Arc Gold",
      desc: "Благородный золотой арк-реактор Тони Старка",
      bg: "bg-amber-500",
      border: "border-amber-400",
      glow: "shadow-amber-500/30",
    },
    {
      id: "violet" as const,
      name: "Luna Cyber Violet",
      desc: "Киберпанк фиолетовый из видео YouTube Shorts",
      bg: "bg-purple-500",
      border: "border-purple-400",
      glow: "shadow-purple-500/30",
    },
    {
      id: "emerald" as const,
      name: "Deep Matrix Emerald",
      desc: "Неоновый изумрудный терминал безопасности",
      bg: "bg-emerald-500",
      border: "border-emerald-400",
      glow: "shadow-emerald-500/30",
    },
  ];

  return (
    <div className="w-full flex flex-col gap-6 bg-slate-900/40 border border-cyan-500/20 rounded-2xl p-6 backdrop-blur-xl shadow-2xl">
      <div className="flex items-center gap-2 pb-3 border-b border-cyan-500/10">
        <Palette className="w-5 h-5 text-cyan-400" />
        <div>
          <h2 className="text-sm font-semibold tracking-wider uppercase text-cyan-300">
            Стили, Темы Оформления & Голографический Визуализатор
          </h2>
          <p className="text-xs text-slate-400">
            Персонализация внешнего вида и визуальных эффектов ассистента
          </p>
        </div>
      </div>

      {/* Visualizer Type Selector */}
      <div className="flex flex-col gap-3">
        <label className="text-xs font-mono uppercase tracking-wider text-slate-300">
          Тип Визуализатора Ядра
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            onClick={() => onSelectVisualizer("orb")}
            className={`flex items-start gap-3 p-4 rounded-xl border text-left transition-all ${
              visualizerType === "orb"
                ? "bg-cyan-500/20 border-cyan-400 shadow-lg shadow-cyan-500/15"
                : "bg-slate-950/60 border-slate-800 hover:border-slate-700"
            }`}
          >
            <div className="w-8 h-8 rounded-full border border-cyan-400/50 flex items-center justify-center shrink-0">
              <span className="w-3 h-3 rounded-full bg-cyan-400 animate-ping" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="text-xs font-bold text-white">3D Particle Sphere (Из Видео)</h4>
                {visualizerType === "orb" && <Check className="w-3.5 h-3.5 text-cyan-400" />}
              </div>
              <p className="text-[11px] text-slate-400 mt-0.5">
                1200+ реагирующих 3D частиц, волновые деформации и мерцание в реальном времени.
              </p>
            </div>
          </button>

          <button
            onClick={() => onSelectVisualizer("reactor")}
            className={`flex items-start gap-3 p-4 rounded-xl border text-left transition-all ${
              visualizerType === "reactor"
                ? "bg-amber-500/20 border-amber-400 shadow-lg shadow-amber-500/15"
                : "bg-slate-950/60 border-slate-800 hover:border-slate-700"
            }`}
          >
            <div className="w-8 h-8 rounded-full border border-amber-400/50 flex items-center justify-center shrink-0">
              <span className="w-3 h-3 rounded-full bg-amber-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="text-xs font-bold text-white">Stark Arc Reactor Mk-50</h4>
                {visualizerType === "reactor" && <Check className="w-3.5 h-3.5 text-amber-400" />}
              </div>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Многоуровневые вращающиеся кольца, сегменты и импульсный реактор энергии.
              </p>
            </div>
          </button>
        </div>
      </div>

      {/* Color Themes */}
      <div className="flex flex-col gap-3">
        <label className="text-xs font-mono uppercase tracking-wider text-slate-300">
          Цветовая Схема Интерфейса
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {themes.map((t) => (
            <button
              key={t.id}
              onClick={() => onSelectTheme(t.id)}
              className={`flex flex-col items-start p-3.5 rounded-xl border transition-all text-left relative overflow-hidden ${
                currentTheme === t.id
                  ? `bg-slate-950/90 ${t.border} shadow-lg ${t.glow}`
                  : "bg-slate-950/50 border-slate-800 hover:border-slate-700"
              }`}
            >
              <div className="flex items-center justify-between w-full mb-2">
                <span className={`w-3.5 h-3.5 rounded-full ${t.bg} shadow-md`} />
                {currentTheme === t.id && <Check className="w-3.5 h-3.5 text-white" />}
              </div>
              <span className="text-xs font-bold text-white mb-0.5">{t.name}</span>
              <span className="text-[10px] text-slate-400 leading-tight">{t.desc}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
