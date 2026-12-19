import { useEffect, useRef } from "react";
import { config } from "../config";
import "./styles/Achievement.css";

const Achievement = () => {
  const { items, clips } = config.achievements;
  const phonesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const videos = Array.from(
      phonesRef.current?.querySelectorAll<HTMLVideoElement>("video") ?? []
    );
    if (!videos.length) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Load and play the clips only while they are on screen.
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          const video = target as HTMLVideoElement;
          if (isIntersecting) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.25 }
    );
    videos.forEach((video) => observer.observe(video));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="achievement-section section-container" id="achievement">
      <h2 className="section-heading achievement-heading reveal">Achievement</h2>
      <div className="achievement-phones" ref={phonesRef}>
        {clips.map((clip) => (
          <div className="achievement-phone reveal" key={clip.video}>
            <span className="achievement-notch" aria-hidden="true"></span>
            <video
              src={clip.video}
              poster={clip.poster}
              aria-label={clip.alt}
              muted
              loop
              playsInline
              preload="none"
            />
          </div>
        ))}
      </div>
      <ul className="achievement-list">
        {items.map((item, index) => (
          <li className="achievement-row reveal" key={index}>
            <strong>{item.highlight}</strong> {item.detail}
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Achievement;
