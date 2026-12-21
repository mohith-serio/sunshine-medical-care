import Image from "next/image";
import { io } from "next/cache";
import { Suspense } from "react";
import Countdown from "./countdown";

async function LiveCountdown() {
  await io();
  // Capture request time for the matching server and hydration snapshots.
  // eslint-disable-next-line react-hooks/purity
  const initialNow = Date.now();
  return <Countdown initialNow={initialNow} />;
}

function CountdownFallback() {
  return (
    <section className="countdown-section" aria-label="Launch countdown">
      <p className="countdown-heading">COUNTDOWN TO LAUNCH</p>
      <p className="countdown-loading" role="status">
        Preparing countdown...
      </p>
    </section>
  );
}

export default function Home() {
  return (
    <div className="launch-shell">
      <header className="launch-header">
        <p className="launch-badge">
          <time dateTime="2026-12-27">
            Full website coming 27 December 2026
          </time>
        </p>
      </header>

      <main className="launch-main">
        <section
          className="sunshine-launch-content"
          aria-labelledby="launch-title"
        >
          <div className="launch-brand">
            <Image
              src="/sunshine-medical-care-logo.jpeg"
              alt="Sunshine Medical Care logo"
              width={1280}
              height={1280}
              preload
              sizes="(max-width: 760px) 184px, 224px"
              className="launch-logo"
            />
            <p className="launch-brand-name">Sunshine Medical Care</p>
            <p className="launch-brand-tagline">You deserve best care.</p>
          </div>

          <h1 className="launch-title" id="launch-title">
            <span>Building a Healthier</span>
            <span>Future for Every Workforce.</span>
          </h1>

          <p className="launch-description">
            Comprehensive healthcare solutions for industries, corporates and
            healthcare institutions. Your trusted healthcare partner since
            2016.
          </p>

          <Suspense fallback={<CountdownFallback />}>
            <LiveCountdown />
          </Suspense>

          <a className="button button-primary launch-cta" href="#contact">
            Talk to our team
          </a>
        </section>
      </main>

      <footer className="launch-footer" id="contact">
        <p>Contact details will be shared soon.</p>
        <p>© 2026 Sunshine Medical Care</p>
      </footer>
    </div>
  );
}
