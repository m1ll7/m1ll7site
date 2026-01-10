// app/page.js
"use client";

import { useEffect, useRef, useState } from "react";

export default function HomePage() {
  const slides = [
    {
      type: "video",
      desktopSrc: "/home/hero-desktop.mp4",
      mobileSrc: "/home/hero-mobile.mp4",
      poster: "/home/pillowcin.jpg",
      label: "Video",
    },
    { type: "image", src: "/home/pillowcin.jpg", alt: "Homepage cinematic image", label: "Image" },
  ];

  const [index, setIndex] = useState(0);

  // refs for both videos
  const desktopVideoRef = useRef(null);
  const mobileVideoRef = useRef(null);

  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);
  const next = () => setIndex((i) => (i + 1) % slides.length);

  // Keyboard arrow support
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Pause videos when leaving the video slide
  useEffect(() => {
    const d = desktopVideoRef.current;
    const m = mobileVideoRef.current;

    if (slides[index]?.type !== "video") {
      for (const v of [d, m]) {
        if (!v) continue;
        try {
          v.pause();
          v.currentTime = 0;
        } catch {}
      }
    }
  }, [index]);

// Resume video when returning to the video slide (mobile browsers need this)
useEffect(() => {
  if (slides[index]?.type !== "video") return;

  const isMobile = window.matchMedia("(max-width: 768px)").matches;
  const v = isMobile ? mobileVideoRef.current : desktopVideoRef.current;
  if (!v) return;

  try {
    // ensure these are set (some browsers are picky)
    v.muted = true;
    v.playsInline = true;

    // try to play (may silently fail if browser blocks it)
    const p = v.play();
    if (p?.catch) p.catch(() => {});
  } catch {}
}, [index, slides]);


  return (
    <div className="page">
      <main>
        {/* HERO MEDIA CAROUSEL */}
        <section id="home-hero" className="hero-media hero-carousel">
          <div className="hero-carousel-viewport">
            {slides[index].type === "video" ? (
              <>
                {/* Desktop video */}
                <video
                  ref={desktopVideoRef}
                  className="hero-image hero-video-desktop"
                  src={slides[index].desktopSrc}
                  poster={slides[index].poster}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                />

                {/* Mobile video */}
                <video
                  ref={mobileVideoRef}
                  className="hero-image hero-video-mobile"
                  src={slides[index].mobileSrc}
                  poster={slides[index].poster}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                />
              </>
            ) : (
              <img className="hero-image" src={slides[index].src} alt={slides[index].alt} />
            )}

            {/* Arrow controls */}
            <button
              type="button"
              className="hero-arrow hero-arrow-left"
              aria-label="Previous hero media"
              onClick={prev}
            >
              ‹
            </button>
            <button
              type="button"
              className="hero-arrow hero-arrow-right"
              aria-label="Next hero media"
              onClick={next}
            >
              ›
            </button>

            {/* Dots */}
            <div className="hero-dots" aria-label="Hero media navigation">
              {slides.map((s, i) => (
                <button
                  key={s.label}
                  type="button"
                  className={`hero-dot ${i === index ? "is-active" : ""}`}
                  aria-label={`Go to ${s.label}`}
                  onClick={() => setIndex(i)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* FEATURE LINKS */}
        <section id="projects" className="home-features">
          <a href="/pillows" className="feature-tile">
            <img src="/home/dualpillows.jpg" alt="Pillows collection" className="feature-image" />
            <div className="feature-label">
              <div className="feature-title">Pillows</div>
            </div>
          </a>

          <a href="/building" className="feature-tile">
            <img src="/home/city3.jpg" alt="Paper Building" className="feature-image" />
            <div className="feature-label">
              <div className="feature-title">Building</div>
            </div>
          </a>
        </section>

        <div className="shell">{/* SHOP / INDEX SECTION ONLY */}</div>
      </main>

      <footer>
        <div className="footer-inner">
          <div className="footer-left">m1ll7 Tech Designs</div>
          <div className="footer-middle">milly.tech@outlook.com</div>
          <a
            href="https://www.instagram.com/m1ll7y/"
            className="footer-right"
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram
          </a>
        </div>
      </footer>
    </div>
  );
}
