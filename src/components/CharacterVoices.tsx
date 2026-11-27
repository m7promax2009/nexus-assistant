"use client";

import React, { useState } from "react";
import { Mic2, Check, Play, Volume2 } from "lucide-react";

interface VoicePreset {
  id: string;
  name: string;
  description: string;
  lang: string;
  isCinema: boolean;
  samplePhrase: string;
}

const VOICES: VoicePreset[] = [
  {
    id: "jarvis-dub",
    name: "J.A.R.V.I.S. (Кинодубляж РФ)",
    description: "Оригинальный благородный голос Джарвиса Тони Старка. Идеальная дикция, обращение 'сэр'.",
    lang: "Русский (Дубляж)",
    isCinema: true,
    samplePhrase: "Всегда к вашим услугам, сэр.",
  },
  {
    id: "bettany-uk",
    name: "Paul Bettany (Original Cinema)",
    description: "Аристократичный британский тембр оригинального голоса Пола Беттани из фильмов Marvel.",
    lang: "English (British)",
    isCinema: true,
    samplePhrase: "Always a pleasure to be of service, sir.",
  },
  {
    id: "friday-ai",
    name: "F.R.I.D.A.Y. (Tactical HUD)",
    description: "Тактический ирландско-русский искусственный интеллект Железного Человека.",
    lang: "Русский / English",
    isCinema: true,
    samplePhrase: "Все системы вооружения откалиброваны, босс.",
  },
  {
    id: "glados-cyber",
    name: "GLaDOS (Cybernetic)",
    description: "Роботизированный модулированный синтез для любителей научно-фантастического ретро-киберпанка.",
    lang: "Multilingual",
    isCinema: false,
    samplePhrase: "Тестирование завершено. Перехожу к следующим протоколам.",
  },
];

export function CharacterVoices() {
  const [activeVoice, setActiveVoice] = useState("jarvis-dub");
  const [playingSample, setPlayingSample] = useState<string | null>(null);

  const testVoiceSample = async (voice: VoicePreset) => {
    setPlayingSample(voice.id);
    try {
      await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "query", text: voice.samplePhrase, speak: true }),
      });
    } catch (err) {
      console.error(err);
    } finally {
      setTimeout(() => setPlayingSample(null), 2500);
    }
  };

  return (
    <div className="w-full bg-slate-900/40 border border-cyan-500/20 rounded-2xl p-5 backdrop-blur-xl shadow-2xl">
      <div className="flex items-center justify-between pb-3 border-b border-cyan-500/10 mb-4">
        <div className="flex items-center gap-2">
          <Mic2 className="w-4 h-4 text-cyan-400" />
          <h2 className="text-sm font-semibold tracking-wider uppercase text-cyan-300">
            Голосовые Профили Персонажей
          </h2>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/30 text-amber-300">
          CINEMATIC VOICES
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {VOICES.map((v) => {
          const isSelected = activeVoice === v.id;
          const isPlaying = playingSample === v.id;

          return (
            <div
              key={v.id}
              onClick={() => setActiveVoice(v.id)}
              className={`p-4 rounded-xl border cursor-pointer transition-all ${
                isSelected
                  ? "bg-cyan-950/40 border-cyan-500/60 shadow-lg shadow-cyan-500/10"
                  : "bg-slate-950/60 border-slate-800/80 hover:border-slate-700"
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <h3 className={`text-xs font-bold ${isSelected ? "text-cyan-300" : "text-slate-200"}`}>
                  {v.name}
                </h3>
                {isSelected && <Check className="w-4 h-4 text-cyan-400" />}
              </div>

              <p className="text-[11px] text-slate-400 leading-relaxed mb-3">
                {v.description}
              </p>

              <div className="flex items-center justify-between pt-2 border-t border-slate-800/60">
                <span className="text-[10px] font-mono text-slate-500">{v.lang}</span>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    testVoiceSample(v);
                  }}
                  className="flex items-center gap-1 text-[11px] font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
                >
                  {isPlaying ? (
                    <>
                      <Volume2 className="w-3.5 h-3.5 animate-pulse text-amber-400" />
                      <span className="text-amber-300">Слушаю...</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3 h-3 fill-current" />
                      <span>Тест голоса</span>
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
