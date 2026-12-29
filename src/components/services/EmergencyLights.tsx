"use client";

import { Pause, Play } from "lucide-react";
import { useId, useState } from "react";
import type { EmergencyLightLayout } from "@/data/services";
import styles from "./EmergencyLights.module.css";

const colors = {
  blue: { glow: "#2f6bff", core: "#dff1ff", lens: "#0b1f6b" },
  red: { glow: "#ff2a1f", core: "#fff0d8", lens: "#5e0709" },
} as const;

type LightsOverlay = EmergencyLightLayout & {
  /** Size of the photo, in the same pixels as the light positions. */
  width: number;
  height: number;
  /** Must match the photo's object-position, e.g. "xMaxYMid" for right center. */
  align: "xMinYMid" | "xMidYMid" | "xMaxYMid";
  className?: string;
};

function Overlay({ width, height, align, blue, red, tilt, className = "" }: LightsOverlay) {
  const id = useId();
  const lights = [
    { name: "blue", ...blue },
    { name: "red", ...red },
  ] as const;

  return (
    <svg
      className={`${styles.overlay} ${className}`}
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio={`${align} slice`}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        {lights.map(({ name }) => (
          <g key={name}>
            <radialGradient id={`${id}-${name}-glow`}>
              <stop offset="0" stopColor={colors[name].glow} stopOpacity="0.75" />
              <stop offset="0.3" stopColor={colors[name].glow} stopOpacity="0.36" />
              <stop offset="0.65" stopColor={colors[name].glow} stopOpacity="0.1" />
              <stop offset="1" stopColor={colors[name].glow} stopOpacity="0" />
            </radialGradient>
            <radialGradient id={`${id}-${name}-core`}>
              <stop offset="0" stopColor="#fff" />
              <stop offset="0.45" stopColor={colors[name].core} stopOpacity="0.85" />
              <stop offset="1" stopColor={colors[name].glow} stopOpacity="0" />
            </radialGradient>
          </g>
        ))}
        <filter id={`${id}-soften`} x="-20%" y="-60%" width="140%" height="220%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
      </defs>
      {lights.map(({ name, x, y, width: lens }) => (
        <g key={name} data-light={name} transform={`translate(${x} ${y}) rotate(${tilt})`}>
          {/* The photo shows both lights on, so this darkens the resting side. */}
          <rect
            className={styles.dim}
            x={-lens / 2}
            y="-14"
            width={lens}
            height="28"
            rx="9"
            fill={colors[name].lens}
            filter={`url(#${id}-soften)`}
          />
          <g className={styles.glow}>
            {/* Wide, faint light on the night scene around the vehicle. */}
            <circle r="300" fill={`url(#${id}-${name}-glow)`} opacity="0.4" />
            <ellipse rx={lens / 2 + 70} ry="74" fill={`url(#${id}-${name}-glow)`} />
            <ellipse rx={lens / 2} ry="13" fill={`url(#${id}-${name}-core)`} />
          </g>
        </g>
      ))}
    </svg>
  );
}

/**
 * Alternating emergency lights drawn over a photo. The parent must be
 * positioned and exactly the size of the photo, which must use
 * `object-fit: cover`; "slice" then crops each overlay the same way. Pass one
 * overlay per art-directed photo and show the matching one with its class.
 */
export function EmergencyLights({ overlays }: { overlays: LightsOverlay[] }) {
  const [paused, setPaused] = useState(false);

  return (
    <div className={styles.lights} data-paused={paused}>
      {overlays.map((overlay) => (
        <Overlay key={`${overlay.width}x${overlay.height}`} {...overlay} />
      ))}
      <button
        className={styles.toggle}
        type="button"
        aria-label={paused ? "Play emergency light animation" : "Pause emergency light animation"}
        onClick={() => setPaused((value) => !value)}
      >
        {paused ? <Play aria-hidden="true" size={18} /> : <Pause aria-hidden="true" size={18} />}
      </button>
    </div>
  );
}
