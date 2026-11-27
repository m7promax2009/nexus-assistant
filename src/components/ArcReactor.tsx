"use client";

import React from "react";
import { motion } from "framer-motion";

interface ArcReactorProps {
  isActive: boolean;
  isListening: boolean;
  isSpeaking: boolean;
  onClick?: () => void;
}

export function ArcReactor({ isActive, isListening, isSpeaking, onClick }: ArcReactorProps) {
  return (
    <div
      onClick={onClick}
      className="relative flex items-center justify-center w-64 h-64 cursor-pointer select-none group"
    >
      {/* Outer ambient glow */}
      <div
        className={`absolute inset-0 rounded-full transition-all duration-700 blur-2xl ${
          isSpeaking
            ? "bg-amber-500/25 scale-110"
            : isListening
            ? "bg-cyan-400/30 scale-105"
            : isActive
            ? "bg-cyan-500/20"
            : "bg-slate-700/10"
        }`}
      />

      {/* Rotating Ring 1 - Counter Clockwise */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute inset-2 rounded-full border border-dashed border-cyan-500/30"
      />

      {/* Rotating Ring 2 - Clockwise with Segments */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
        className="absolute inset-6 rounded-full border-2 border-t-cyan-400/70 border-r-transparent border-b-cyan-500/50 border-l-transparent"
      />

      {/* Rotating Ring 3 - Inner Fine Segments */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        className="absolute inset-10 rounded-full border border-dotted border-cyan-300/40"
      />

      {/* Triangular / Geometric Energy Stabilizer */}
      <div className="absolute inset-14 rounded-full border border-cyan-500/50 flex items-center justify-center bg-cyan-950/20 backdrop-blur-md">
        {/* Pulsing Core */}
        <motion.div
          animate={{
            scale: isSpeaking ? [1, 1.25, 1.05, 1.2, 1] : isListening ? [1, 1.15, 1] : [1, 1.05, 1],
            opacity: isSpeaking ? [0.9, 1, 0.95] : [0.7, 0.9, 0.7],
          }}
          transition={{ duration: isSpeaking ? 1.2 : 2.5, repeat: Infinity, ease: "easeInOut" }}
          className={`w-20 h-20 rounded-full flex flex-col items-center justify-center shadow-inner transition-colors duration-500 ${
            isSpeaking
              ? "bg-gradient-to-tr from-amber-600 to-amber-300 shadow-amber-500/60"
              : isListening
              ? "bg-gradient-to-tr from-cyan-600 to-cyan-300 shadow-cyan-400/60"
              : "bg-gradient-to-tr from-cyan-900 to-cyan-500 shadow-cyan-500/40"
          }`}
        >
          <div className="w-12 h-12 rounded-full bg-slate-950/90 border border-cyan-400/80 flex items-center justify-center shadow-lg">
            <span
              className={`text-xs font-mono font-bold tracking-tighter ${
                isSpeaking ? "text-amber-300" : "text-cyan-300"
              }`}
            >
              {isSpeaking ? "SPEAK" : isListening ? "LISTEN" : "READY"}
            </span>
          </div>
        </motion.div>
      </div>

      {/* Holographic Compass ticks */}
      <div className="absolute inset-0 flex items-center justify-between px-1 pointer-events-none text-[8px] font-mono text-cyan-400/40">
        <span>090°</span>
        <span>270°</span>
      </div>
      <div className="absolute inset-0 flex flex-col items-center justify-between py-1 pointer-events-none text-[8px] font-mono text-cyan-400/40">
        <span>000°</span>
        <span>180°</span>
      </div>
    </div>
  );
}
