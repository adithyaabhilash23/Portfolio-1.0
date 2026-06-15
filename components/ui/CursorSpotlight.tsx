"use client";

import { useEffect, useRef } from "react";

export function CursorSpotlight() {
  const divRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Disable on mobile/touch devices
    if (window.matchMedia("(hover: none) and (pointer: coarse)").matches || window.innerWidth < 768) {
      return;
    }

    const updateMousePosition = (e: MouseEvent) => {
      if (!divRef.current) return;
      divRef.current.style.setProperty("--x", `${e.clientX}px`);
      divRef.current.style.setProperty("--y", `${e.clientY}px`);
    };

    window.addEventListener("mousemove", updateMousePosition);
    return () => window.removeEventListener("mousemove", updateMousePosition);
  }, []);

  return (
    <div
      ref={divRef}
      className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300 hidden md:block"
      style={{
        background: `radial-gradient(600px circle at var(--x, -1000px) var(--y, -1000px), rgba(139, 92, 246, 0.08), transparent 40%)`,
      }}
    />
  );
}
