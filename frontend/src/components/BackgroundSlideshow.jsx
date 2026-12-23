import { useEffect, useState } from "react";

const BACKGROUND_IMAGES = [
  { src: "/team-photo.jpeg", position: "center 28%" },
  { src: "/dasara-champions.jpeg", position: "center 35%" },
  { src: "/ksfa-stadium.jpeg", position: "center 45%" },
  { src: "/tournament-winners.jpeg", position: "center 30%" },
  { src: "/c-division-prize.jpeg", position: "center 35%" },
];

const SLIDE_DURATION = 6500;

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
      {BACKGROUND_IMAGES.map((image, index) => (
        <img
          key={image.src}
          src={image.src}
          alt=""
          className={`bg-slide ${index === activeIndex ? "active" : ""}`}
          style={{ objectPosition: image.position }}
          loading={index === 0 ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={index === 0 ? "high" : "low"}
          draggable="false"
        />
      ))}
      <div className="bg-slideshow-overlay" />
    </div>
  );
}
