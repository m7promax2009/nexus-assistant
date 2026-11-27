"use client";

import React, { useState } from "react";
import { Eye, Camera, RefreshCw, CheckCircle2 } from "lucide-react";

export function VisionInspector() {
  const [analyzing, setAnalyzing] = useState(false);
  const [prompt, setPrompt] = useState("Опиши, что сейчас открыто на экране и найди активную задачу");
  const [analysisResult, setAnalysisResult] = useState<string | null>(null);

  const captureAndAnalyze = async () => {
    setAnalyzing(true);
    setAnalysisResult(null);
    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "vision", prompt }),
      });
      if (res.ok) {
        const json = await res.json();
        setAnalysisResult(json.response || "Анализ завершен, сэр.");
      }
    } catch (err: any) {
      setAnalysisResult(`Ошибка анализа: ${err?.message}`);
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="w-full bg-slate-900/40 border border-cyan-500/20 rounded-2xl p-5 backdrop-blur-xl shadow-2xl">
      <div className="flex items-center justify-between pb-3 border-b border-cyan-500/10 mb-4">
        <div className="flex items-center gap-2">
          <Eye className="w-4 h-4 text-cyan-400" />
          <h2 className="text-sm font-semibold tracking-wider uppercase text-cyan-300">
            Мультимодальное Зрение Экрана
          </h2>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950/60 border border-cyan-500/30 text-cyan-400">
          VISION ENGINE ACTIVE
        </span>
      </div>

      <p className="text-xs text-slate-400 leading-relaxed mb-4">
        Джарвис мгновенно делает снимок экрана вашего Mac, распознает открытые окна, текст, код, ошибки в терминале и предлагает точные решения.
      </p>

      <div className="flex flex-col sm:flex-row items-center gap-3 mb-4">
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Что проанализировать на экране?"
          className="flex-1 w-full bg-slate-950/60 border border-slate-800 focus:border-cyan-500/50 rounded-xl px-4 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none transition-colors"
        />

        <button
          onClick={captureAndAnalyze}
          disabled={analyzing}
          className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-600 to-cyan-500 hover:from-cyan-500 hover:to-cyan-400 text-slate-950 rounded-xl text-xs font-bold transition-all shadow-lg shadow-cyan-500/20 disabled:opacity-50"
        >
          {analyzing ? (
            <>
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              <span>Анализирую...</span>
            </>
          ) : (
            <>
              <Camera className="w-3.5 h-3.5" />
              <span>Снимок & Анализ</span>
            </>
          )}
        </button>
      </div>

      {analysisResult && (
        <div className="bg-slate-950/70 border border-cyan-500/30 rounded-xl p-4 text-xs text-slate-200 leading-relaxed font-mono">
          <div className="flex items-center gap-2 text-cyan-400 font-bold mb-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>ОТЧЕТ КОГНИТИВНОГО ЗРЕНИЯ:</span>
          </div>
          <p className="whitespace-pre-wrap">{analysisResult}</p>
        </div>
      )}
    </div>
  );
}
