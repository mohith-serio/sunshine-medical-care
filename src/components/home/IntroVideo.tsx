"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import styles from "./IntroVideo.module.css";

export function IntroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  // Next.js keeps a page it navigates away from, so stop the sound on leaving.
  useLayoutEffect(() => {
    const video = videoRef.current;
    return () => video?.pause();
  }, []);

  function start() {
    const video = videoRef.current;
    if (!video) return;
    // The video can only take focus once it has controls.
    video.controls = true;
    video.focus({ preventScroll: true });
    setStarted(true);
    // If playback is refused, the native controls are there to try again.
    video.play().catch(() => {});
  }

  return (
    <div className={styles.player}>
      <video
        ref={videoRef}
        className={styles.video}
        src="/videos/sunshine-introduction.mp4"
        poster="/images/sunshine-introduction-poster.webp"
        width={1920}
        height={1080}
        preload="none"
        playsInline
        controls={started}
        aria-label="Sunshine Medical Care introduction video"
      />
      {!started && (
        <button
          type="button"
          className={styles.play}
          onClick={start}
          aria-label="Play the Sunshine Medical Care introduction video"
        >
          <Play aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
