import React, { useRef, useState, useEffect, useCallback } from "react";

const BASE = import.meta.env.BASE_URL;

function formatTime(seconds: number): string {
  if (isNaN(seconds) || !isFinite(seconds)) return "00:00";
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);
  if (h > 0) {
    return `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function VideoSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const volumeRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [muted, setMuted] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [isDraggingProgress, setIsDraggingProgress] = useState(false);
  const [isDraggingVolume, setIsDraggingVolume] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [buffered, setBuffered] = useState(0);
  const [started, setStarted] = useState(false); // has user pressed play at least once

  /* ── Auto-hide controls ───────────────────────────────────── */
  const scheduleHide = useCallback(() => {
    if (hideTimer.current) clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => {
      if (playing) setShowControls(false);
    }, 3000);
  }, [playing]);

  const revealControls = useCallback(() => {
    setShowControls(true);
    scheduleHide();
  }, [scheduleHide]);

  useEffect(() => {
    if (playing) scheduleHide();
    else {
      if (hideTimer.current) clearTimeout(hideTimer.current);
      setShowControls(true);
    }
    return () => { if (hideTimer.current) clearTimeout(hideTimer.current); };
  }, [playing, scheduleHide]);

  /* ── Video events ─────────────────────────────────────────── */
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    const syncDuration = () => {
      if (isFinite(v.duration) && v.duration > 0) {
        setDuration(v.duration);
      }
    };

    const onTimeUpdate = () => {
      if (!isDraggingProgress) setCurrentTime(v.currentTime);
      syncDuration();
      if (v.buffered.length > 0 && isFinite(v.duration) && v.duration > 0) {
        setBuffered((v.buffered.end(v.buffered.length - 1) / v.duration) * 100);
      }
    };
    const onPlay = () => { setPlaying(true); setStarted(true); syncDuration(); };
    const onPause = () => setPlaying(false);
    const onEnded = () => { setPlaying(false); setShowControls(true); };
    const onVolumeChange = () => {
      setVolume(v.volume);
      setMuted(v.muted);
    };
    const onFsChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    if (v.readyState >= 1) {
      syncDuration();
    }

    v.addEventListener("timeupdate", onTimeUpdate);
    v.addEventListener("loadedmetadata", syncDuration);
    v.addEventListener("loadeddata", syncDuration);
    v.addEventListener("durationchange", syncDuration);
    v.addEventListener("canplay", syncDuration);
    v.addEventListener("play", onPlay);
    v.addEventListener("pause", onPause);
    v.addEventListener("ended", onEnded);
    v.addEventListener("volumechange", onVolumeChange);
    document.addEventListener("fullscreenchange", onFsChange);

    return () => {
      v.removeEventListener("timeupdate", onTimeUpdate);
      v.removeEventListener("loadedmetadata", syncDuration);
      v.removeEventListener("loadeddata", syncDuration);
      v.removeEventListener("durationchange", syncDuration);
      v.removeEventListener("canplay", syncDuration);
      v.removeEventListener("play", onPlay);
      v.removeEventListener("pause", onPause);
      v.removeEventListener("ended", onEnded);
      v.removeEventListener("volumechange", onVolumeChange);
      document.removeEventListener("fullscreenchange", onFsChange);
    };
  }, [isDraggingProgress]);

  /* ── Play / Pause ─────────────────────────────────────────── */
  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) v.play(); else v.pause();
  };

  /* ── Progress bar drag ────────────────────────────────────── */
  const getProgressFraction = (e: MouseEvent | TouchEvent | React.MouseEvent | React.TouchEvent) => {
    const bar = progressRef.current;
    if (!bar) return 0;
    const rect = bar.getBoundingClientRect();
    const clientX = "touches" in e ? e.touches[0].clientX : (e as MouseEvent).clientX;
    return Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
  };

  const seekTo = (fraction: number) => {
    const v = videoRef.current;
    if (!v || !duration) return;
    const t = fraction * duration;
    v.currentTime = t;
    setCurrentTime(t);
  };

  const onProgressMouseDown = (e: React.MouseEvent) => {
    setIsDraggingProgress(true);
    seekTo(getProgressFraction(e));
    revealControls();
  };
  const onProgressTouchStart = (e: React.TouchEvent) => {
    setIsDraggingProgress(true);
    seekTo(getProgressFraction(e));
    revealControls();
  };

  useEffect(() => {
    if (!isDraggingProgress) return;
    const onMove = (e: MouseEvent | TouchEvent) => seekTo(getProgressFraction(e));
    const onUp = () => setIsDraggingProgress(false);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    window.addEventListener("touchmove", onMove, { passive: true });
    window.addEventListener("touchend", onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
      window.removeEventListener("touchmove", onMove);
      window.removeEventListener("touchend", onUp);
    };
  }, [isDraggingProgress, duration]); // eslint-disable-line

  /* ── Volume bar drag ──────────────────────────────────────── */
  const getVolumeFraction = (e: MouseEvent | TouchEvent | React.MouseEvent | React.TouchEvent) => {
    const bar = volumeRef.current;
    if (!bar) return 1;
    const rect = bar.getBoundingClientRect();
    const clientX = "touches" in e ? e.touches[0].clientX : (e as MouseEvent).clientX;
    return Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
  };

  const setVol = (fraction: number) => {
    const v = videoRef.current;
    if (!v) return;
    v.volume = fraction;
    v.muted = fraction === 0;
    setVolume(fraction);
    setMuted(fraction === 0);
  };

  const onVolumeMouseDown = (e: React.MouseEvent) => {
    setIsDraggingVolume(true);
    setVol(getVolumeFraction(e));
  };
  const onVolumeTouchStart = (e: React.TouchEvent) => {
    setIsDraggingVolume(true);
    setVol(getVolumeFraction(e));
  };

  useEffect(() => {
    if (!isDraggingVolume) return;
    const onMove = (e: MouseEvent | TouchEvent) => setVol(getVolumeFraction(e));
    const onUp = () => setIsDraggingVolume(false);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    window.addEventListener("touchmove", onMove, { passive: true });
    window.addEventListener("touchend", onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
      window.removeEventListener("touchmove", onMove);
      window.removeEventListener("touchend", onUp);
    };
  }, [isDraggingVolume]); // eslint-disable-line

  /* ── Mute toggle ──────────────────────────────────────────── */
  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  /* ── Fullscreen ───────────────────────────────────────────── */
  const toggleFullscreen = () => {
    const el = containerRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
  };

  /* ── Derived values ───────────────────────────────────────── */
  const progressPct = duration ? (currentTime / duration) * 100 : 0;
  const effectiveVolume = muted ? 0 : volume;

  /* ── Icons ─────────────────────────────────────────────────── */
  const PlayIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M8 5v14l11-7z" />
    </svg>
  );
  const PauseIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
    </svg>
  );
  const VolumeIcon = ({ level }: { level: number }) => {
    if (level === 0) return (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M16.5 12A4.5 4.5 0 0 0 14 7.97V10l2.5 2.5zm2.5 0c0 1.77-.77 3.37-2 4.46l1.42 1.42A8.17 8.17 0 0 0 21 12zm-9-6L7 9H4v6h3l3 3V6zm7.07 7.07L19 14.5l-1.41-1.41L16 14.68z" />
        <path d="M4.27 3L3 4.27 7.73 9H4v6h3l3 3v-6.73l4.25 4.26c-.67.51-1.42.93-2.25 1.17v2.07c1.38-.32 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z" />
      </svg>
    );
    if (level < 0.5) return (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M18.5 12A4.5 4.5 0 0 0 16 7.97v8.05c1.48-1.03 2.5-2.65 2.5-4.02zM5 9v6h4l5 5V4L9 9H5z" />
      </svg>
    );
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 7.97v8.05c1.48-1.03 2.5-2.65 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
      </svg>
    );
  };
  const FullscreenIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      {isFullscreen
        ? <path d="M5 16h3v3h2v-5H5v2zm3-8H5v2h5V5H8v3zm6 11h2v-3h3v-2h-5v5zm2-11V5h-2v5h5V8h-3z" />
        : <path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z" />
      }
    </svg>
  );

  return (
    <section
      id="video"
      className="scroll-mt-24 py-6 sm:py-8 bg-transparent"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ── Outer wrapper ── */}
        <div
          ref={containerRef}
          className="relative aspect-video rounded-xl overflow-hidden border-2 border-[#243D2B] bg-[#1a1a1a] shadow-[6px_6px_0px_#352C24] group"
          onMouseMove={revealControls}
          onTouchStart={revealControls}
          style={{ cursor: showControls ? "default" : "none" }}
        >
          {/* ── Video element ── */}
          <video
            ref={videoRef}
            className="w-full h-full object-contain"
            playsInline
            preload="metadata"
            poster={`${BASE}assets/aistudio/hero_img/lsdt.jpg`}
            onClick={togglePlay}
          >
            <source
              src={`${BASE}assets/aistudio/clipannhontay-web.mp4`}
              type="video/mp4"
            />
          </video>

          {/* ── Big play button overlay (before first play) ── */}
          {!started && (
            <button
              onClick={togglePlay}
              aria-label="Phát video"
              className="absolute inset-0 flex items-center justify-center"
            >
              <div className="absolute inset-0 bg-[#243D2B]/40" />
              <div className="relative z-10 w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#FAF6ED] border-2 border-[#C76B45] flex items-center justify-center shadow-lg hover:scale-105 transition-transform duration-200">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7 sm:w-9 sm:h-9 text-[#243D2B] ml-1">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </button>
          )}

          {/* ── Controls bar ── */}
          <div
            className={`absolute bottom-0 left-0 right-0 transition-opacity duration-300 ${
              showControls ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
          >
            {/* gradient backdrop */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none" />

            <div className="relative px-3 pb-3 pt-8 space-y-1.5">
              {/* ── Progress bar ── */}
              <div
                ref={progressRef}
                className="relative h-1.5 rounded-full bg-white/20 cursor-pointer group/progress"
                onMouseDown={onProgressMouseDown}
                onTouchStart={onProgressTouchStart}
                role="slider"
                aria-label="Vị trí phát"
                aria-valuenow={currentTime}
                aria-valuemin={0}
                aria-valuemax={duration}
              >
                {/* buffered */}
                <div
                  className="absolute inset-y-0 left-0 rounded-full bg-white/30"
                  style={{ width: `${buffered}%` }}
                />
                {/* played */}
                <div
                  className="absolute inset-y-0 left-0 rounded-full bg-[#FAF6ED] group-hover/progress:bg-[#C76B45] transition-colors"
                  style={{ width: `${progressPct}%` }}
                />
                {/* thumb */}
                <div
                  className="absolute top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-white shadow-md opacity-0 group-hover/progress:opacity-100 transition-opacity"
                  style={{ left: `calc(${progressPct}% - 7px)` }}
                />
              </div>

              {/* ── Bottom row ── */}
              <div className="flex items-center gap-2 text-white">
                {/* Play/Pause */}
                <button
                  onClick={togglePlay}
                  aria-label={playing ? "Tạm dừng" : "Phát"}
                  className="p-1 rounded hover:bg-white/20 transition-colors flex-shrink-0"
                >
                  {playing ? <PauseIcon /> : <PlayIcon />}
                </button>

                {/* Volume */}
                <div className="flex items-center gap-1.5 group/vol">
                  <button
                    onClick={toggleMute}
                    aria-label={muted ? "Bật âm" : "Tắt âm"}
                    className="p-1 rounded hover:bg-white/20 transition-colors flex-shrink-0"
                  >
                    <VolumeIcon level={effectiveVolume} />
                  </button>
                  {/* Volume slider */}
                  <div
                    ref={volumeRef}
                    className="relative h-1.5 w-0 group-hover/vol:w-16 sm:group-hover/vol:w-20 overflow-hidden group-hover/vol:overflow-visible transition-all duration-200 rounded-full bg-white/20 cursor-pointer flex-shrink-0"
                    onMouseDown={onVolumeMouseDown}
                    onTouchStart={onVolumeTouchStart}
                    role="slider"
                    aria-label="Âm lượng"
                    aria-valuenow={Math.round(effectiveVolume * 100)}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  >
                    <div
                      className="absolute inset-y-0 left-0 rounded-full bg-white"
                      style={{ width: `${effectiveVolume * 100}%` }}
                    />
                  </div>
                </div>

                {/* Time */}
                <div className="text-xs font-mono tracking-wider text-white/90 flex-shrink-0 ml-0.5">
                  {formatTime(currentTime)}
                  <span className="text-white/50 mx-0.5">/</span>
                  {formatTime(duration)}
                </div>

                {/* Spacer */}
                <div className="flex-1" />

                {/* Fullscreen */}
                <button
                  onClick={toggleFullscreen}
                  aria-label={isFullscreen ? "Thoát toàn màn hình" : "Toàn màn hình"}
                  className="p-1 rounded hover:bg-white/20 transition-colors flex-shrink-0"
                >
                  <FullscreenIcon />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
