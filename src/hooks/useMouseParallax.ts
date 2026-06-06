"use client";

import { useEffect, useState, useCallback } from "react";

interface MousePos {
  x: number; // -1 to 1, normalized
  y: number;
}

export function useMouseParallax() {
  const [mouse, setMouse] = useState<MousePos>({ x: 0, y: 0 });

  const handleMove = useCallback((e: MouseEvent) => {
    const x = (e.clientX / window.innerWidth) * 2 - 1;
    const y = (e.clientY / window.innerHeight) * 2 - 1;
    setMouse({ x, y });
  }, []);

  useEffect(() => {
    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, [handleMove]);

  return mouse;
}
