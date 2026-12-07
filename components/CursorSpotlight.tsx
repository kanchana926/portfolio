"use client";

import { useEffect, useRef } from "react";

export default function CursorSpotlight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
    if (isCoarsePointer) return;

    const handleMove = (e: MouseEvent) => {
      el.style.setProperty("--sx", `${e.clientX}px`);
      el.style.setProperty("--sy", `${e.clientY}px`);
    };

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] h-screen w-screen transition-[background] duration-150 ease-out"
      style={{
        background:
          "radial-gradient(520px circle at var(--sx, 50vw) var(--sy, 30vh), rgba(56,163,165,0.08), rgba(87,204,153,0.05) 45%, transparent 65%)",
      }}
    />
  );
}
