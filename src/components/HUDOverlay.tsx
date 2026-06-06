"use client";

import { useEffect, useRef } from "react";

interface HUDOverlayProps {
  mouseX: number;
  mouseY: number;
}

export default function HUDOverlay({ mouseX, mouseY }: HUDOverlayProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;
    const g = svgRef.current.querySelector("#hud-group") as SVGGElement;
    if (!g) return;

    // Subtle parallax rotation based on mouse
    const rotateX = mouseY * 3;
    const rotateY = mouseX * 3;
    const scale = 1 + Math.abs(mouseX * mouseY) * 0.05;
    g.style.transform = `rotate(${rotateY}deg) scale(${scale})`;
    g.style.transformOrigin = "50% 50%";
  }, [mouseX, mouseY]);

  return (
    <svg
      ref={svgRef}
      id="hud-overlay"
      viewBox="0 0 1000 1000"
      preserveAspectRatio="xMidYMid meet"
    >
      <g id="hud-group" style={{ transition: "transform 0.3s ease-out" }}>
        {/* Crosshair lines */}
        <line
          x1="500"
          y1="380"
          x2="500"
          y2="470"
          stroke="white"
          strokeWidth="0.5"
        />
        <line
          x1="500"
          y1="530"
          x2="500"
          y2="620"
          stroke="white"
          strokeWidth="0.5"
        />
        <line
          x1="380"
          y1="500"
          x2="470"
          y2="500"
          stroke="white"
          strokeWidth="0.5"
        />
        <line
          x1="530"
          y1="500"
          x2="620"
          y2="500"
          stroke="white"
          strokeWidth="0.5"
        />

        {/* Thin corner brackets */}
        <path
          d="M420,420 L420,440 M420,420 L440,420"
          stroke="white"
          strokeWidth="0.4"
          fill="none"
        />
        <path
          d="M580,420 L580,440 M580,420 L560,420"
          stroke="white"
          strokeWidth="0.4"
          fill="none"
        />
        <path
          d="M420,580 L420,560 M420,580 L440,580"
          stroke="white"
          strokeWidth="0.4"
          fill="none"
        />
        <path
          d="M580,580 L580,560 M580,580 L560,580"
          stroke="white"
          strokeWidth="0.4"
          fill="none"
        />

        {/* Center diamond */}
        <polygon
          points="500,494 506,500 500,506 494,500"
          stroke="white"
          strokeWidth="0.4"
          fill="none"
        />
      </g>
    </svg>
  );
}
