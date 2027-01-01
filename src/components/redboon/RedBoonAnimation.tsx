"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import styles from "./RedBoonAnimation.module.css";

/** Silent, looping blood donation animation. Plays only while it is on screen. */
export function RedBoonAnimation() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const pausedRef = useRef(false);
  const [paused, setPaused] = useState(false);

  const changePaused = useCallback((value: boolean) => {
    pausedRef.current = value;
    setPaused(value);
  }, []);

  const play = useCallback((video: HTMLVideoElement) => {
    // React does not always write the muted attribute, and browsers block sound.
    video.muted = true;
    video.play().catch((error: unknown) => {
      // Blocked, for example by a phone's low power mode: offer the play button.
      // Other rejections only mean that a pause came before playback began.
      if (error instanceof DOMException && error.name === "NotAllowedError") changePaused(true);
    });
  }, [changePaused]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || typeof window.IntersectionObserver !== "function") return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let onScreen = false;
    const update = () => {
      if (onScreen && !reducedMotion.matches && !pausedRef.current) play(video);
      else video.pause();
    };
    const observer = new IntersectionObserver((entries) => {
      onScreen = entries[entries.length - 1].isIntersecting;
      update();
    });
    observer.observe(video);
    reducedMotion.addEventListener("change", update);

    return () => {
      observer.disconnect();
      reducedMotion.removeEventListener("change", update);
      video.pause();
    };
  }, [play]);

  function toggle() {
    const video = videoRef.current;
    if (!video) return;
    changePaused(!paused);
    if (paused) play(video);
    else video.pause();
  }

  return (
    <>
      <video
        ref={videoRef}
        className={styles.video}
        src="/videos/redboon-animation.mp4"
        poster="/images/redboon-animation-poster.webp"
        width={880}
        height={576}
        preload="none"
        muted
        loop
        playsInline
        disablePictureInPicture
        aria-hidden="true"
      />
      <p className="sr-only">
        Donate blood, save lives. One donation, a lifetime of gratitude.
      </p>
      <button
        className={styles.toggle}
        type="button"
        aria-label={paused ? "Play blood donation animation" : "Pause blood donation animation"}
        onClick={toggle}
      >
        {paused ? <Play aria-hidden="true" size={18} /> : <Pause aria-hidden="true" size={18} />}
      </button>
    </>
  );
}
