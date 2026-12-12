"use client";

import { useEffect, useRef, useState } from "react";
import { useAmbientSoundContext } from "@/components/AmbientSoundProvider";

export default function AmbientSoundPlayer() {
  const {
    isPlaying,
    currentPreset,
    presets,
    volume,
    togglePlay,
    nextPreset,
    selectPreset,
    setVolume,
  } = useAmbientSoundContext();

  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative flex items-center">
      <div className="inline-flex h-9 items-center gap-0.5 rounded-lg border border-slate-200/90 bg-white px-1 text-slate-700 shadow-xs dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300">
        {/* Play / Pause */}
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? `Pause ${currentPreset.label}` : `Play ${currentPreset.label}`}
          title={isPlaying ? `Pause ambient sound (${currentPreset.label})` : `Play ambient sound (${currentPreset.label})`}
          className="inline-flex h-7 w-7 items-center justify-center rounded-md transition hover:bg-slate-100 hover:text-slate-950 dark:hover:bg-white/10 dark:hover:text-white"
        >
          {isPlaying ? (
            <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <rect x="6" y="5" width="4" height="14" rx="1" />
              <rect x="14" y="5" width="4" height="14" rx="1" />
            </svg>
          ) : (
            <svg className="h-3.5 w-3.5 translate-x-[0.5px]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M7 5.5v13l11-6.5-11-6.5Z" />
            </svg>
          )}
        </button>

        {/* Visualizer + Preset Toggle Popover Button */}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label="Ambient sound settings"
          title="Select ambient preset & volume"
          className="inline-flex h-7 items-center gap-1.5 rounded-md px-1.5 text-xs font-medium transition hover:bg-slate-100 hover:text-slate-950 dark:hover:bg-white/10 dark:hover:text-white"
        >
          <span className="flex h-3.5 items-end gap-[2px]" aria-hidden="true">
            <span
              className={`w-[2px] rounded-full transition-all ${
                isPlaying
                  ? "ambient-bar-1 bg-emerald-600 dark:bg-emerald-400"
                  : "h-1.5 bg-slate-400 dark:bg-slate-500"
              }`}
            />
            <span
              className={`w-[2px] rounded-full transition-all ${
                isPlaying
                  ? "ambient-bar-2 bg-emerald-600 dark:bg-emerald-400"
                  : "h-2.5 bg-slate-400 dark:bg-slate-500"
              }`}
            />
            <span
              className={`w-[2px] rounded-full transition-all ${
                isPlaying
                  ? "ambient-bar-3 bg-emerald-600 dark:bg-emerald-400"
                  : "h-1 bg-slate-400 dark:bg-slate-500"
              }`}
            />
          </span>
          <span className="hidden sm:inline max-w-[4.5rem] truncate text-[11px] tracking-tight">
            {currentPreset.shortLabel}
          </span>
        </button>

        {/* Next Preset */}
        <button
          type="button"
          onClick={nextPreset}
          aria-label="Next ambient sound preset"
          title="Next sound preset"
          className="inline-flex h-7 w-7 items-center justify-center rounded-md transition hover:bg-slate-100 hover:text-slate-950 dark:hover:bg-white/10 dark:hover:text-white"
        >
          <svg
            className="h-3.5 w-3.5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polygon points="5 4 15 12 5 20 5 4" fill="currentColor" stroke="none" />
            <line x1="19" y1="5" x2="19" y2="19" />
          </svg>
        </button>
      </div>

      {/* Popover panel */}
      {open && (
        <div
          role="dialog"
          aria-label="Ambient sound controls"
          className="absolute right-0 top-11 z-50 w-64 rounded-xl border border-slate-200 bg-white/95 p-3.5 shadow-xl backdrop-blur-md dark:border-white/10 dark:bg-[#111827]/95"
        >
          <div className="flex items-center justify-between pb-2.5 border-b border-slate-100 dark:border-white/10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Ambient Sound
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Web Audio Synth · {isPlaying ? "Playing" : "Paused"}
              </p>
            </div>
            <button
              type="button"
              onClick={togglePlay}
              className="rounded-md bg-slate-900 px-2.5 py-1 text-xs font-semibold text-white transition hover:bg-slate-700 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
            >
              {isPlaying ? "Pause" : "Play"}
            </button>
          </div>

          <div className="mt-2.5 space-y-1">
            {presets.map((preset) => {
              const active = preset.id === currentPreset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => selectPreset(preset.id)}
                  className={`flex w-full flex-col items-start rounded-lg px-2.5 py-1.5 text-left transition ${
                    active
                      ? "bg-slate-100 text-slate-950 dark:bg-white/10 dark:text-white"
                      : "text-slate-600 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-white/5"
                  }`}
                >
                  <span className="flex w-full items-center justify-between text-xs font-semibold">
                    {preset.label}
                    {active && (
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    )}
                  </span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">
                    {preset.description}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-white/10">
            <div className="flex items-center justify-between text-[11px] font-medium text-slate-600 dark:text-slate-400">
              <label htmlFor="ambient-volume">Volume</label>
              <span className="font-mono">{Math.round(volume * 100)}%</span>
            </div>
            <input
              id="ambient-volume"
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={volume}
              onChange={(e) => setVolume(Number.parseFloat(e.target.value))}
              className="mt-1.5 h-1.5 w-full cursor-pointer accent-slate-900 dark:accent-white"
            />
          </div>
        </div>
      )}
    </div>
  );
}
