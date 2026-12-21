"use client";

import { useEffect, useState } from "react";

type TimeRemaining = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

const units: { label: string; key: keyof TimeRemaining }[] = [
  { label: "Days", key: "days" },
  { label: "Hours", key: "hours" },
  { label: "Minutes", key: "minutes" },
  { label: "Seconds", key: "seconds" },
];

const launchTime = Date.parse("2026-12-26T18:30:00.000Z");

function getTimeRemaining(targetTime: number, now: number): TimeRemaining {
  const totalSeconds = Math.max(0, Math.floor((targetTime - now) / 1000));

  return {
    days: Math.floor(totalSeconds / 86_400),
    hours: Math.floor((totalSeconds % 86_400) / 3_600),
    minutes: Math.floor((totalSeconds % 3_600) / 60),
    seconds: totalSeconds % 60,
  };
}

function ActiveCountdown({
  targetTime,
  initialNow,
}: {
  targetTime: number;
  initialNow: number;
}) {
  const [now, setNow] = useState(initialNow);

  useEffect(() => {
    const updateCountdown = () => setNow(Date.now());

    updateCountdown();
    const intervalId = window.setInterval(updateCountdown, 1000);
    return () => window.clearInterval(intervalId);
  }, [targetTime]);

  const remaining = getTimeRemaining(targetTime, now);
  const accessibleTime =
    now >= targetTime
      ? "Launch time reached"
      : `${remaining.days} days, ${remaining.hours} hours, ${remaining.minutes} minutes, ${remaining.seconds} seconds`;

  return (
    <section className="countdown-section" aria-label="Launch countdown">
      <p className="countdown-heading">COUNTDOWN TO LAUNCH</p>
      <div
        className="countdown"
        role="timer"
        aria-label={`Countdown to 27 December 2026 at 12:00 AM IST. ${accessibleTime}.`}
        aria-live="off"
      >
        {units.map(({ key, label }) => (
          <div className="countdown-unit" key={key} aria-hidden="true">
            <span className="countdown-value">
              {String(remaining[key]).padStart(2, "0")}
            </span>
            <span className="countdown-label">{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function Countdown({ initialNow }: { initialNow: number }) {
  return <ActiveCountdown targetTime={launchTime} initialNow={initialNow} />;
}
