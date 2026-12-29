"use client";

import { Pause, Play } from "lucide-react";
import { useId, useState } from "react";
import type { EmergencyLightPositions } from "@/data/services";
import styles from "./EmergencyLights.module.css";

const colors = {
  blue: { glow: "#2f6bff", core: "#dff1ff", lens: "#0b1f6b" },
  red: { glow: "#ff2a1f", core: "#fff0d8", lens: "#5e0709" },
} as const;

/**
 * Alternating emergency lights drawn over a 1200x675 photo. The parent must be
 * positioned and exactly the size of the photo, which must use a centred
 * `object-fit: cover`; "slice" then crops this overlay the same way.
 */
export function EmergencyLights({ blue, red, tilt }: EmergencyLightPositions) {
  const [paused, setPaused] = useState(false);
  const id = useId();
  const lights = [
    { name: "blue", ...blue },
    { name: "red", ...red },
  ] as const;

  return (
    <div className={styles.lights} data-paused={paused}>
      <svg
        className={styles.overlay}
        viewBox="0 0 1200 675"
        preserveAspectRatio="xMidYMid slice"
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
            <feGaussianBlur stdDeviation="2.5" />
          </filter>
        </defs>
        {lights.map(({ name, x, y }) => (
          <g key={name} data-light={name} transform={`translate(${x} ${y}) rotate(${tilt})`}>
            {/* The photo shows both lights on, so this darkens the resting side. */}
            <rect
              className={styles.dim}
              x="-36"
              y="-11"
              width="72"
              height="22"
              rx="8"
              fill={colors[name].lens}
              filter={`url(#${id}-soften)`}
            />
            <g className={styles.glow}>
              <ellipse rx="105" ry="74" fill={`url(#${id}-${name}-glow)`} />
              <ellipse rx="36" ry="11" fill={`url(#${id}-${name}-core)`} />
            </g>
          </g>
        ))}
      </svg>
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
