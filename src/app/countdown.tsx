"use client";

import { useEffect, useState } from "react";

const launchTime = Date.parse("2026-12-27T00:00:00+05:30");

type TimeRemaining = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

function getTimeRemaining(now: number): TimeRemaining {
  const totalSeconds = Math.max(0, Math.floor((launchTime - now) / 1000));

  return {
    days: Math.floor(totalSeconds / 86_400),
    hours: Math.floor((totalSeconds % 86_400) / 3_600),
    minutes: Math.floor((totalSeconds % 3_600) / 60),
    seconds: totalSeconds % 60,
  };
}

const units: { label: string; key: keyof TimeRemaining }[] = [
  { label: "Days", key: "days" },
  { label: "Hours", key: "hours" },
  { label: "Minutes", key: "minutes" },
  { label: "Seconds", key: "seconds" },
];

export default function Countdown() {
  const [remaining, setRemaining] = useState<TimeRemaining | null>(null);

  useEffect(() => {
    const updateCountdown = () => setRemaining(getTimeRemaining(Date.now()));
    updateCountdown();

    const intervalId = window.setInterval(updateCountdown, 1000);
    return () => window.clearInterval(intervalId);
  }, []);

  const accessibleTime = remaining
    ? `${remaining.days} days, ${remaining.hours} hours, ${remaining.minutes} minutes, ${remaining.seconds} seconds`
    : "Calculating time remaining";

  return (
    <div
      className="countdown"
      role="timer"
      aria-label={`Countdown to 27 December 2026 at 12:00 AM Asia/Kolkata. ${accessibleTime}.`}
      aria-live="off"
    >
      {units.map(({ key, label }) => (
        <div className="countdown-unit" key={key} aria-hidden="true">
          <span className="countdown-value">
            {remaining ? String(remaining[key]).padStart(2, "0") : "--"}
          </span>
          <span className="countdown-label">{label}</span>
        </div>
      ))}
    </div>
  );
}
