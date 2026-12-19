import { useState } from "react";
import { config } from "../config";
import ImageViewer from "./ImageViewer";
import "./styles/Achievement.css";

const Achievement = () => {
  const { items, photos } = config.achievements;
  const [active, setActive] = useState<number | null>(null);

  return (
    <section className="achievement-section section-container" id="achievement">
      <h2 className="section-heading achievement-heading reveal">Achievement</h2>
      <div className="achievement-phones">
        {photos.map((photo, index) => (
          <button
            type="button"
            className="achievement-phone reveal"
            key={photo.src}
            onClick={() => setActive(index)}
            aria-label={`View photo: ${photo.alt}`}
            data-cursor="disable"
          >
            <span className="achievement-notch" aria-hidden="true"></span>
            <img src={photo.src} alt="" loading="lazy" decoding="async" />
          </button>
        ))}
      </div>
      <ul className="achievement-list">
        {items.map((item, index) => (
          <li className="achievement-row reveal" key={index}>
            <strong>{item.highlight}</strong> {item.detail}
          </li>
        ))}
      </ul>
      {active !== null && (
        <ImageViewer
          images={photos}
          index={active}
          onChange={setActive}
          onClose={() => setActive(null)}
        />
      )}
    </section>
  );
};

export default Achievement;
