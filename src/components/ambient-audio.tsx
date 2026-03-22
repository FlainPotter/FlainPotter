"use client";

import { useEffect, useRef, useState } from "react";
import { Music, Volume2, VolumeX } from "lucide-react";

const STORAGE_KEY = "site-audio-volume";
const STORAGE_MUTE = "site-audio-muted";

export function AmbientAudio() {
  const ref = useRef<HTMLAudioElement>(null);
  const [muted, setMuted] = useState(true);
  const [volume, setVolume] = useState(0.35);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const v = window.localStorage.getItem(STORAGE_KEY);
    const m = window.localStorage.getItem(STORAGE_MUTE);
    if (v !== null) {
      const n = Number(v);
      if (!Number.isNaN(n) && n >= 0 && n <= 1) setVolume(n);
    }
    if (m === "0") setMuted(false);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.volume = volume;
    el.muted = muted;
    window.localStorage.setItem(STORAGE_KEY, String(volume));
    window.localStorage.setItem(STORAGE_MUTE, muted ? "1" : "0");
  }, [volume, muted]);

  useEffect(() => {
    const el = ref.current;
    if (!el || muted) return;
    el.play().catch(() => {});
  }, [muted]);

  return (
    <div className="ambient-audio">
      <audio ref={ref} src="/audio/outer-wilds.wav" loop preload="auto" />
      <Music size={15} strokeWidth={1.75} className="ambient-audio__icon" aria-hidden />
      <button
        type="button"
        className="ambient-audio__mute"
        onClick={() => {
          setMuted((m) => {
            const next = !m;
            if (!next) ref.current?.play().catch(() => {});
            return next;
          });
        }}
        aria-label={muted ? "Unmute music" : "Mute music"}
        title={muted ? "开启音乐" : "静音"}
      >
        {muted ? <VolumeX size={16} strokeWidth={2} /> : <Volume2 size={16} strokeWidth={2} />}
      </button>
      <label className="ambient-audio__vol-label">
        <span className="sr-only">Volume</span>
        <input
          type="range"
          min={0}
          max={1}
          step={0.02}
          value={volume}
          disabled={muted}
          onChange={(e) => setVolume(Number(e.target.value))}
          className="ambient-audio__range"
        />
      </label>
    </div>
  );
}
