import { useEffect, useState } from "react";

const BACKGROUND_IMAGES = [
  "/team-photo.jpeg",
  "/dasara-champions.jpeg",
  "/ksfa-stadium.jpeg",
  "/tournament-winners.jpeg",
  "/c-division-prize.jpeg",
];

const SLIDE_DURATION = 7000;

export default function BackgroundSlideshow() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [animate, setAnimate] = useState(true);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setAnimate(!motionQuery.matches);

    updatePreference();
    motionQuery.addEventListener("change", updatePreference);
    return () => motionQuery.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (!animate) return undefined;

    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % BACKGROUND_IMAGES.length);
    }, SLIDE_DURATION);

    return () => window.clearInterval(interval);
  }, [animate]);

  return (
    <div className="bg-slideshow" aria-hidden="true">
      {BACKGROUND_IMAGES.map((src, index) => (
        <img
          key={src}
          src={src}
          alt=""
          className={`bg-slide ${index === activeIndex ? "active" : ""}`}
          loading={index === 0 ? "eager" : "lazy"}
          decoding="async"
        />
      ))}
      <div className="bg-slideshow-overlay" />
    </div>
  );
}
