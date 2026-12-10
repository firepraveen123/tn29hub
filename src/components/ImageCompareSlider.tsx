"use client";

import { useState, useRef, useCallback, useEffect } from "react";

interface ImageCompareSliderProps {
  id?: string;
  beforeImg: string;
  afterImg: string;
  beforeAlt?: string;
  afterAlt?: string;
  beforeLabel?: string;
  afterLabel?: string;
  aspectRatioClass?: string;
  afterBorderClass?: string;
}

export default function ImageCompareSlider({
  beforeImg,
  afterImg,
  beforeAlt = "Before framing",
  afterAlt = "After framing",
  beforeLabel = "RAW SNAPSHOT",
  afterLabel = "MUSEUM ARCHIVAL FRAME",
  aspectRatioClass = "aspect-[4/3]",
  afterBorderClass = "border-[#A16207]",
}: ImageCompareSliderProps) {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    let pos = ((clientX - rect.left) / rect.width) * 100;
    if (pos < 5) pos = 5;
    if (pos > 95) pos = 95;
    setPosition(pos);
  }, []);

  const handlePointerDown = useCallback((e: React.PointerEvent) => {
    isDragging.current = true;
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    updatePosition(e.clientX);
  }, [updatePosition]);

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    if (!isDragging.current) return;
    updatePosition(e.clientX);
  }, [updatePosition]);

  const handlePointerUp = useCallback((e: React.PointerEvent) => {
    isDragging.current = false;
    (e.target as HTMLElement).releasePointerCapture?.(e.pointerId);
  }, []);

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className={`relative w-full ${aspectRatioClass} rounded-xl overflow-hidden select-none group shadow-inner cursor-ew-resize touch-none`}
    >
      {/* Background: AFTER (Framed) */}
      <div className="absolute inset-0 w-full h-full bg-tint-frames p-4 sm:p-8 flex items-center justify-center pointer-events-none">
        <div className={`w-full h-full bg-surface p-3 sm:p-4 rounded shadow-2xl border-[6px] ${afterBorderClass}`}>
          <div className="w-full h-full border border-accent-frames/40 p-2 sm:p-3 flex items-center justify-center overflow-hidden">
            <img
              className="w-full h-full object-cover rounded-sm"
              alt={afterAlt}
              src={afterImg}
            />
          </div>
        </div>
      </div>

      {/* Foreground: BEFORE (Clipped) */}
      <div
        className="absolute inset-0 h-full overflow-hidden bg-slate-200 pointer-events-none"
        style={{ width: `${position}%` }}
      >
        <div
          className="absolute inset-0 h-full flex items-center justify-center p-8 bg-amber-50/50"
          style={{ width: containerRef.current ? `${containerRef.current.clientWidth}px` : "100%" }}
        >
          <div className="w-2/3 h-4/5 shadow-md transform -rotate-1">
            <img
              className="w-full h-full object-cover"
              alt={beforeAlt}
              src={beforeImg}
            />
          </div>
        </div>
      </div>

      {/* Divider Handle Line */}
      <div
        className="absolute top-0 bottom-0 w-1 bg-white shadow-[0_0_10px_rgba(0,0,0,0.5)] flex items-center justify-center pointer-events-none"
        style={{ left: `${position}%`, transform: "translateX(-50%)" }}
      >
        <div className="w-10 h-10 rounded-full bg-white shadow-xl flex items-center justify-center border-2 border-accent-frames text-accent-frames">
          <span className="material-symbols-outlined text-[20px]">swap_horiz</span>
        </div>
      </div>

      {/* Labels */}
      <div className="absolute top-4 left-4 z-10 pointer-events-none">
        <span className="px-2.5 py-1 rounded-lg bg-white/95 backdrop-blur-md text-slate-800 text-[10px] font-label-code uppercase tracking-wider border border-slate-200 shadow-sm font-bold">
          {beforeLabel}
        </span>
      </div>
      <div className="absolute top-4 right-4 z-10 pointer-events-none">
        <span className="px-2.5 py-1 rounded bg-accent-frames text-white text-[10px] font-label-code uppercase tracking-wider shadow">
          {afterLabel}
        </span>
      </div>
    </div>
  );
}

