"use client";

import React, { useEffect, useRef } from "react";

interface ParticleOrbProps {
  isListening: boolean;
  isSpeaking: boolean;
  isThinking?: boolean;
  statusText?: string;
  theme?: "cyan" | "gold" | "violet" | "emerald";
  onClick?: () => void;
}

interface Point3D {
  x: number;
  y: number;
  z: number;
  baseRadius: number;
}

export function ParticleOrb({
  isListening,
  isSpeaking,
  isThinking = false,
  statusText = "Слушаю...",
  theme = "cyan",
  onClick,
}: ParticleOrbProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    const dpr = window.devicePixelRatio || 1;
    const size = 320;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    // Generate 1200 points on a sphere using Fibonacci distribution
    const count = 1200;
    const points: Point3D[] = [];
    const phi = Math.PI * (3 - Math.sqrt(5)); // Golden angle

    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = phi * i;
      const x = Math.cos(theta) * radiusAtY;
      const z = Math.sin(theta) * radiusAtY;
      points.push({ x, y, z, baseRadius: 105 });
    }

    let rotX = 0;
    let rotY = 0;
    let time = 0;

    const render = () => {
      time += 0.02;

      // Dynamic rotation speed based on state
      const rotSpeedY = isThinking ? 0.025 : isSpeaking ? 0.015 : isListening ? 0.012 : 0.006;
      const rotSpeedX = isThinking ? 0.018 : 0.004;
      rotY += rotSpeedY;
      rotX += rotSpeedX;

      ctx.clearRect(0, 0, size, size);

      const cx = size / 2;
      const cy = size / 2;
      const fov = 340;

      // Pick theme colors
      let baseHue = 188; // Cyan default
      if (theme === "gold" || isSpeaking) baseHue = 38; // Amber / Gold
      else if (theme === "violet" || isThinking) baseHue = 270; // Purple / Violet
      else if (theme === "emerald") baseHue = 155; // Matrix Emerald

      // Sort points by rotated Z for correct depth rendering
      const projected = points.map((p) => {
        // Multi-frequency wave displacement across sphere
        let wave = Math.sin(p.x * 3.5 + time * 3) * Math.cos(p.y * 3.5 + time * 2);
        let amplitude = 6;
        if (isSpeaking) {
          amplitude = 22 * (0.8 + 0.4 * Math.sin(time * 8));
        } else if (isListening) {
          amplitude = 16 * (0.8 + 0.3 * Math.sin(time * 5));
        } else if (isThinking) {
          amplitude = 12 * Math.sin(time * 6);
        }

        const currentRadius = p.baseRadius + wave * amplitude;
        const px = p.x * currentRadius;
        const py = p.y * currentRadius;
        const pz = p.z * currentRadius;

        // Rotate around X
        const cosX = Math.cos(rotX);
        const sinX = Math.sin(rotX);
        const y1 = py * cosX - pz * sinX;
        const z1 = py * sinX + pz * cosX;

        // Rotate around Y
        const cosY = Math.cos(rotY);
        const sinY = Math.sin(rotY);
        const x2 = px * cosY + z1 * sinY;
        const z2 = -px * sinY + z1 * cosY;

        // Perspective Projection
        const scale = fov / (fov + z2);
        const sx = cx + x2 * scale;
        const sy = cy + y1 * scale;

        return {
          sx,
          sy,
          z: z2,
          scale,
        };
      });

      projected.sort((a, b) => a.z - b.z);

      // Render glowing aura in center
      const auraGrad = ctx.createRadialGradient(cx, cy, 20, cx, cy, 140);
      const auraAlpha = isSpeaking ? 0.22 : isListening ? 0.26 : 0.12;
      auraGrad.addColorStop(0, `hsla(${baseHue}, 100%, 65%, ${auraAlpha})`);
      auraGrad.addColorStop(0.6, `hsla(${baseHue}, 90%, 45%, ${auraAlpha * 0.4})`);
      auraGrad.addColorStop(1, "transparent");
      ctx.fillStyle = auraGrad;
      ctx.fillRect(0, 0, size, size);

      // Render particles
      for (let i = 0; i < projected.length; i++) {
        const p = projected[i];
        // Normalized depth from -100 to +100
        const normZ = (p.z + 110) / 220; // 0 (back) to 1 (front)
        const alpha = Math.max(0.12, Math.min(1.0, normZ * normZ * 1.1));
        const radius = Math.max(0.7, p.scale * (normZ > 0.6 ? 2.2 : 1.3));

        ctx.beginPath();
        ctx.arc(p.sx, p.sy, radius, 0, Math.PI * 2);

        if (normZ > 0.75) {
          // Front glowing particles
          ctx.fillStyle = `hsla(${baseHue}, 100%, 92%, ${alpha})`;
          ctx.shadowColor = `hsl(${baseHue}, 100%, 60%)`;
          ctx.shadowBlur = isSpeaking || isListening ? 8 : 4;
        } else {
          // Mid and background particles
          ctx.fillStyle = `hsla(${baseHue}, 80%, 60%, ${alpha * 0.75})`;
          ctx.shadowBlur = 0;
        }

        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [isListening, isSpeaking, isThinking, theme]);

  return (
    <div
      onClick={onClick}
      className="relative flex flex-col items-center justify-center cursor-pointer select-none group"
    >
      {/* Canvas Particle Sphere */}
      <div className="relative w-[320px] h-[320px] flex items-center justify-center">
        <canvas
          ref={canvasRef}
          style={{ width: 320, height: 320 }}
          className="transition-transform duration-500 group-hover:scale-105"
        />

        {/* Ambient Ring indicator */}
        <div
          className={`absolute inset-4 rounded-full border border-dashed transition-all duration-700 pointer-events-none ${
            isSpeaking
              ? "border-amber-400/30 scale-105 animate-pulse"
              : isListening
              ? "border-cyan-400/40 scale-105 animate-pulse"
              : "border-cyan-500/10"
          }`}
        />
      </div>

      {/* Dynamic Status Text directly under sphere (exact match to video) */}
      <div className="mt-2 flex flex-col items-center gap-1.5 text-center">
        <span
          className={`text-sm md:text-base font-medium tracking-wide transition-colors duration-300 ${
            isSpeaking
              ? "text-amber-300"
              : isListening
              ? "text-cyan-300"
              : isThinking
              ? "text-purple-300"
              : "text-slate-300"
          }`}
        >
          {statusText}
        </span>

        {/* Status Indicator pill */}
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-slate-950/70 border border-slate-800/80 text-[11px] font-mono text-slate-400">
          <span
            className={`w-2 h-2 rounded-full ${
              isSpeaking
                ? "bg-amber-400 animate-ping"
                : isListening
                ? "bg-emerald-400 animate-pulse"
                : "bg-cyan-400"
            }`}
          />
          <span className="text-slate-200">
            {isSpeaking ? "говорит" : isListening ? "слушаю..." : "• понял"}
          </span>
        </div>
      </div>
    </div>
  );
}
