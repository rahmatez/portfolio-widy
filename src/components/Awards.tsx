import { useState } from "react";
import Marquee from "react-fast-marquee";
import ImageViewer, { type ViewerImage } from "./ImageViewer";
import { config } from "../config";
import "./styles/Awards.css";

// Thumbnails scroll in the band; the viewer swaps in the full-size scan.
const certificates: ViewerImage[] = config.certificates.map((certificate) => ({
  src: `/images/certificates/${certificate.image}.webp`,
  full: `/images/certificates/full/${certificate.image}.webp`,
  alt: certificate.alt,
}));

const Awards = () => {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section className="awards-section band" id="awards">
      <div className="section-container awards-container">
        <h2 className="section-heading band-heading reveal">
          Awards <span>&amp;</span> Certificates
        </h2>
      </div>
      <div className="awards-marquee">
        <Marquee speed={35} pauseOnHover autoFill play={active === null}>
          {certificates.map((certificate, index) => (
            <button
              type="button"
              className="awards-cert"
              key={certificate.src}
              onClick={() => setActive(index)}
              aria-label={`View certificate: ${certificate.alt}`}
            >
              <img src={certificate.src} alt={certificate.alt} decoding="async" />
            </button>
          ))}
        </Marquee>
      </div>
      {active !== null && (
        <ImageViewer
          images={certificates}
          index={active}
          onChange={setActive}
          onClose={() => setActive(null)}
        />
      )}
    </section>
  );
};

export default Awards;
