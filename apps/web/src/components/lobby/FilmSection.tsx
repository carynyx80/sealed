"use client";
// Home-page § 02: the 48 second explainer film. Poster first; the video only downloads when someone presses play.
import { useRef, useState } from "react";
import { SealMark } from "../ui/SealMark";
import { FadeIn } from "../motion/FadeIn";

const SRC = "/film/sealed-explainer.mp4";
const POSTER = "/film/sealed-explainer-poster.jpg";

export function FilmSection() {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  const play = () => {
    const v = ref.current;
    if (!v) return;
    setStarted(true);
    v.muted = false;
    void v.play().catch(() => {
      // Some browsers refuse unmuted playback; fall back to muted so the film still plays.
      v.muted = true;
      void v.play().catch(() => {});
    });
  };

  return (
    <section className="pt-20 sm:pt-28" aria-labelledby="film-title">
      <FadeIn className="grid gap-6 pb-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <p className="section-mark">§ 02 · The film</p>
          <h2 id="film-title" className="mt-4 text-display-lg text-ink">
            Sealed in 48 <span className="accent">seconds</span>
          </h2>
        </div>
        <p className="max-w-md text-[15px] leading-relaxed text-ink-slate lg:col-span-5 lg:justify-self-end">
          Why public bids get front-run, how a sealed auction clears at one price, and how buybacks run from day one. Sound on.
        </p>
      </FadeIn>
      <FadeIn>
        <div className="relative overflow-hidden rounded-card border border-ink bg-night shadow-[0_1px_0_rgba(15,15,13,0.08)]">
          <video
            ref={ref}
            className="block aspect-video w-full bg-night"
            src={SRC}
            poster={POSTER}
            preload="none"
            playsInline
            controls={started}
            onEnded={() => setStarted(false)}
            aria-label="Sealed explainer film, 48 seconds"
          />
          {!started && (
            <button
              type="button"
              onClick={play}
              className="group absolute inset-0 flex items-end justify-start p-3 transition-colors hover:bg-night/10 focus-visible:outline-none sm:p-6"
              aria-label="Play the Sealed explainer film, 48 seconds, with sound"
            >
              <span className="flex items-center gap-2 rounded-full bg-paper p-1.5 text-ink sm:gap-3 shadow-[0_8px_30px_rgba(0,0,0,0.35)] ring-1 ring-ink/10 transition-transform duration-200 group-hover:scale-[1.04] group-focus-visible:ring-2 group-focus-visible:ring-signal sm:py-3 sm:pl-3 sm:pr-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-paper sm:h-12 sm:w-12">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true" className="h-3.5 w-3.5 translate-x-[1px] sm:h-[18px] sm:w-[18px]">
                    <path d="M7 4.5v15a1 1 0 0 0 1.52.85l12-7.5a1 1 0 0 0 0-1.7l-12-7.5A1 1 0 0 0 7 4.5z" />
                  </svg>
                </span>
                <span className="hidden text-base font-semibold sm:inline">Watch the film</span>
                <span className="num hidden text-[12px] text-ink-muted sm:inline">0:48</span>
              </span>
            </button>
          )}
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[10.5px] uppercase tracking-[0.06em] text-ink-muted">
          <span className="flex items-center gap-2">
            <SealMark size={16} /> Sealed · Sealed-block launchpad on Solana
          </span>
          <span>Original score · 1080p film, streamed at 720p</span>
        </div>
      </FadeIn>
    </section>
  );
}
