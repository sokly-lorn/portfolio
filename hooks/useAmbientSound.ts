"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type SoundPresetId = "soft-rain" | "warm-breeze" | "calm-drone";

export type SoundPreset = {
  id: SoundPresetId;
  label: string;
  shortLabel: string;
  description: string;
};

export const SOUND_PRESETS: SoundPreset[] = [
  {
    id: "soft-rain",
    label: "Soft Rain",
    shortLabel: "Rain",
    description: "Filtered pink noise with gentle droplet modulation",
  },
  {
    id: "warm-breeze",
    label: "Warm Breeze",
    shortLabel: "Breeze",
    description: "Slow LFO-swept brown noise",
  },
  {
    id: "calm-drone",
    label: "Calm Focus Drone",
    shortLabel: "Focus",
    description: "Ultra-soft harmonic fifths with breathing envelope",
  },
];

const STORAGE_PRESET_KEY = "ambient-sound-preset";
const STORAGE_VOLUME_KEY = "ambient-sound-volume";

type ActiveGraph = {
  stop: () => void;
};

function createNoiseBuffer(
  ctx: AudioContext,
  type: "pink" | "brown",
  durationSeconds = 4
): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const length = sampleRate * durationSeconds;
  const buffer = ctx.createBuffer(2, length, sampleRate);

  for (let channel = 0; channel < 2; channel++) {
    const output = buffer.getChannelData(channel);
    if (type === "pink") {
      let b0 = 0;
      let b1 = 0;
      let b2 = 0;
      let b3 = 0;
      let b4 = 0;
      let b5 = 0;
      let b6 = 0;
      for (let i = 0; i < length; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.05;
        b6 = white * 0.115926;
      }
    } else {
      let lastOut = 0;
      for (let i = 0; i < length; i++) {
        const white = Math.random() * 2 - 1;
        output[i] = (lastOut + 0.02 * white) / 1.02;
        lastOut = output[i];
        output[i] *= 0.25;
      }
    }
  }
  return buffer;
}

function buildPresetGraph(
  ctx: AudioContext,
  destination: AudioNode,
  presetId: SoundPresetId
): ActiveGraph {
  const nodesToDisconnect: AudioNode[] = [];
  const sourcesToStop: AudioScheduledSourceNode[] = [];

  if (presetId === "soft-rain") {
    const source = ctx.createBufferSource();
    source.buffer = createNoiseBuffer(ctx, "pink", 4);
    source.loop = true;

    const bandpass = ctx.createBiquadFilter();
    bandpass.type = "bandpass";
    bandpass.frequency.value = 950;
    bandpass.Q.value = 0.65;

    const lowpass = ctx.createBiquadFilter();
    lowpass.type = "lowpass";
    lowpass.frequency.value = 2600;

    // Gentle droplet modulation via slow LFO
    const lfo = ctx.createOscillator();
    lfo.type = "sine";
    lfo.frequency.value = 0.28;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 240;

    const subGain = ctx.createGain();
    subGain.gain.value = 0.85;

    lfo.connect(lfoGain);
    lfoGain.connect(bandpass.frequency);

    source.connect(bandpass);
    bandpass.connect(lowpass);
    lowpass.connect(subGain);
    subGain.connect(destination);

    source.start();
    lfo.start();

    sourcesToStop.push(source, lfo);
    nodesToDisconnect.push(source, bandpass, lowpass, lfo, lfoGain, subGain);
  } else if (presetId === "warm-breeze") {
    const source = ctx.createBufferSource();
    source.buffer = createNoiseBuffer(ctx, "brown", 5);
    source.loop = true;

    const lowpass = ctx.createBiquadFilter();
    lowpass.type = "lowpass";
    lowpass.frequency.value = 420;
    lowpass.Q.value = 1.4;

    const lfo = ctx.createOscillator();
    lfo.type = "sine";
    lfo.frequency.value = 0.11;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 220;

    const subGain = ctx.createGain();
    subGain.gain.value = 0.9;

    lfo.connect(lfoGain);
    lfoGain.connect(lowpass.frequency);

    source.connect(lowpass);
    lowpass.connect(subGain);
    subGain.connect(destination);

    source.start();
    lfo.start();

    sourcesToStop.push(source, lfo);
    nodesToDisconnect.push(source, lowpass, lfo, lfoGain, subGain);
  } else {
    // Calm Focus Drone: warm harmonic fifths (C3, G3, D4) with slow breathing envelope
    const frequencies = [
      { freq: 130.81, type: "sine" as OscillatorType, gain: 0.16 },
      { freq: 196.0, type: "triangle" as OscillatorType, gain: 0.08 },
      { freq: 293.66, type: "sine" as OscillatorType, gain: 0.05 },
    ];

    const lowpass = ctx.createBiquadFilter();
    lowpass.type = "lowpass";
    lowpass.frequency.value = 620;

    const breathGain = ctx.createGain();
    breathGain.gain.value = 0.72;

    const lfo = ctx.createOscillator();
    lfo.type = "sine";
    lfo.frequency.value = 0.08;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 0.18;

    lfo.connect(lfoGain);
    lfoGain.connect(breathGain.gain);

    for (const voice of frequencies) {
      const osc = ctx.createOscillator();
      osc.type = voice.type;
      osc.frequency.value = voice.freq;

      const vGain = ctx.createGain();
      vGain.gain.value = voice.gain;

      osc.connect(vGain);
      vGain.connect(lowpass);
      osc.start();

      sourcesToStop.push(osc);
      nodesToDisconnect.push(osc, vGain);
    }

    lowpass.connect(breathGain);
    breathGain.connect(destination);
    lfo.start();

    sourcesToStop.push(lfo);
    nodesToDisconnect.push(lowpass, breathGain, lfo, lfoGain);
  }

  return {
    stop: () => {
      for (const s of sourcesToStop) {
        try {
          s.stop();
        } catch {
          // Ignore if already stopped
        }
      }
      for (const n of nodesToDisconnect) {
        try {
          n.disconnect();
        } catch {
          // Ignore disconnect errors
        }
      }
    },
  };
}

export function useAmbientSound() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [presetIndex, setPresetIndex] = useState(0);
  const [volume, setVolumeState] = useState(0.35);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const activeGraphRef = useRef<ActiveGraph | null>(null);

  // Hydrate persisted preset & volume (never autoplays)
  useEffect(() => {
    try {
      const savedPreset = localStorage.getItem(STORAGE_PRESET_KEY);
      if (savedPreset) {
        const idx = SOUND_PRESETS.findIndex((p) => p.id === savedPreset);
        if (idx >= 0) {
          queueMicrotask(() => setPresetIndex(idx));
        }
      }
      const savedVol = localStorage.getItem(STORAGE_VOLUME_KEY);
      if (savedVol !== null) {
        const parsed = Number.parseFloat(savedVol);
        if (!Number.isNaN(parsed) && parsed >= 0 && parsed <= 1) {
          queueMicrotask(() => setVolumeState(parsed));
        }
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const ensureContext = useCallback(() => {
    if (!audioCtxRef.current) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      const ctx = new AudioCtx();
      const master = ctx.createGain();
      master.gain.value = 0.0001;
      master.connect(ctx.destination);
      audioCtxRef.current = ctx;
      masterGainRef.current = master;
    }
    return {
      ctx: audioCtxRef.current,
      master: masterGainRef.current!,
    };
  }, []);

  const startPreset = useCallback(
    async (index: number, targetVolume: number) => {
      const { ctx, master } = ensureContext();
      if (ctx.state === "suspended") {
        await ctx.resume();
      }
      if (activeGraphRef.current) {
        activeGraphRef.current.stop();
        activeGraphRef.current = null;
      }
      const preset = SOUND_PRESETS[index] ?? SOUND_PRESETS[0];
      activeGraphRef.current = buildPresetGraph(ctx, master, preset.id);

      const now = ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(Math.max(master.gain.value, 0.0001), now);
      master.gain.exponentialRampToValueAtTime(
        Math.max(targetVolume, 0.0001),
        now + 0.35
      );
    },
    [ensureContext]
  );

  const stopAudio = useCallback(async () => {
    const ctx = audioCtxRef.current;
    const master = masterGainRef.current;
    if (!ctx || !master) return;

    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(Math.max(master.gain.value, 0.0001), now);
    master.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);

    window.setTimeout(() => {
      if (activeGraphRef.current) {
        activeGraphRef.current.stop();
        activeGraphRef.current = null;
      }
      if (ctx.state === "running") {
        ctx.suspend().catch(() => {});
      }
    }, 260);
  }, []);

  const togglePlay = useCallback(async () => {
    if (isPlaying) {
      setIsPlaying(false);
      await stopAudio();
    } else {
      setIsPlaying(true);
      await startPreset(presetIndex, volume);
    }
  }, [isPlaying, presetIndex, startPreset, stopAudio, volume]);

  const nextPreset = useCallback(async () => {
    const nextIdx = (presetIndex + 1) % SOUND_PRESETS.length;
    setPresetIndex(nextIdx);
    try {
      localStorage.setItem(STORAGE_PRESET_KEY, SOUND_PRESETS[nextIdx].id);
    } catch {
      // Ignore storage error
    }
    if (isPlaying) {
      await startPreset(nextIdx, volume);
    }
  }, [isPlaying, presetIndex, startPreset, volume]);

  const selectPreset = useCallback(
    async (id: SoundPresetId) => {
      const idx = SOUND_PRESETS.findIndex((p) => p.id === id);
      if (idx < 0) return;
      setPresetIndex(idx);
      try {
        localStorage.setItem(STORAGE_PRESET_KEY, id);
      } catch {
        // Ignore storage error
      }
      if (isPlaying) {
        await startPreset(idx, volume);
      }
    },
    [isPlaying, startPreset, volume]
  );

  const setVolume = useCallback((nextVolume: number) => {
    const clamped = Math.min(1, Math.max(0, nextVolume));
    setVolumeState(clamped);
    try {
      localStorage.setItem(STORAGE_VOLUME_KEY, String(clamped));
    } catch {
      // Ignore storage error
    }
    const ctx = audioCtxRef.current;
    const master = masterGainRef.current;
    if (ctx && master && ctx.state === "running") {
      const now = ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setTargetAtTime(Math.max(clamped, 0.0001), now, 0.06);
    }
  }, []);

  // Clean up on full app unmount
  useEffect(() => {
    return () => {
      if (activeGraphRef.current) {
        activeGraphRef.current.stop();
        activeGraphRef.current = null;
      }
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
        audioCtxRef.current = null;
      }
    };
  }, []);

  return {
    isPlaying,
    currentPreset: SOUND_PRESETS[presetIndex] ?? SOUND_PRESETS[0],
    presets: SOUND_PRESETS,
    volume,
    togglePlay,
    nextPreset,
    selectPreset,
    setVolume,
  };
}
