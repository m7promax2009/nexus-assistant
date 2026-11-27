"use client";

import React, { useEffect, useState } from "react";
import { Cpu, HardDrive, Battery, Shield, ShieldAlert, Activity, Wifi } from "lucide-react";

interface TelemetryData {
  status: string;
  uptime: string;
  conversation_active: boolean;
  system: {
    cpu: string;
    ram: string;
    battery: string;
    active_app: string;
  };
}

export function TelemetryBar() {
  const [data, setData] = useState<TelemetryData | null>(null);
  const [isSentryArmed, setIsSentryArmed] = useState(false);

  const fetchStatus = async () => {
    try {
      const res = await fetch("/api/assistant");
      if (res.ok) {
        const json = await res.json();
        setData(json);
      }
    } catch (err) {
      // quiet fail
    }
  };

  useEffect(() => {
    fetchStatus();
    const interval = setInterval(fetchStatus, 4000);
    return () => clearInterval(interval);
  }, []);

  const toggleSentry = async () => {
    try {
      const nextMode = isSentryArmed ? "off" : "on";
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "sentry", mode: nextMode }),
      });
      if (res.ok) {
        setIsSentryArmed(nextMode === "on");
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="w-full bg-slate-950/80 border-b border-cyan-500/20 px-6 py-2.5 backdrop-blur-md flex flex-wrap items-center justify-between gap-4 text-xs font-mono select-none">
      {/* Brand & Connection */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1.5 text-cyan-400 font-bold tracking-wider">
          <Activity className="w-4 h-4 text-cyan-400 animate-pulse" />
          <span>J.A.R.V.I.S. // NEXUS CORE</span>
        </div>
        <span className="text-slate-600">|</span>
        <div className="flex items-center gap-1 text-emerald-400">
          <Wifi className="w-3.5 h-3.5" />
          <span>ONLINE (DAEMON IPC)</span>
        </div>
      </div>

      {/* Telemetry Stats */}
      <div className="flex items-center gap-6 text-slate-300">
        <div className="flex items-center gap-1.5">
          <Battery className="w-3.5 h-3.5 text-cyan-400" />
          <span>{data?.system?.battery?.includes("%") ? data.system.battery.split(";")[0] : "AC Power"}</span>
        </div>

        <div className="flex items-center gap-1.5">
          <Cpu className="w-3.5 h-3.5 text-cyan-400" />
          <span>APP: <strong className="text-cyan-300 font-semibold">{data?.system?.active_app || "macOS"}</strong></span>
        </div>

        <div className="flex items-center gap-1.5">
          <HardDrive className="w-3.5 h-3.5 text-cyan-400" />
          <span>UPTIME: {data?.uptime || "1h 24m"}</span>
        </div>
      </div>

      {/* Sentry Security Quick Toggle */}
      <div className="flex items-center gap-3">
        <button
          onClick={toggleSentry}
          className={`flex items-center gap-1.5 px-3 py-1 rounded border text-[11px] uppercase tracking-wider font-semibold transition-all ${
            isSentryArmed
              ? "bg-red-500/20 border-red-500/50 text-red-300 shadow-lg shadow-red-500/20"
              : "bg-cyan-500/10 border-cyan-500/30 text-cyan-300 hover:bg-cyan-500/20"
          }`}
        >
          {isSentryArmed ? (
            <>
              <ShieldAlert className="w-3.5 h-3.5 text-red-400 animate-pulse" />
              <span>SENTRY ARMED</span>
            </>
          ) : (
            <>
              <Shield className="w-3.5 h-3.5 text-cyan-400" />
              <span>ARM SENTINEL</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
