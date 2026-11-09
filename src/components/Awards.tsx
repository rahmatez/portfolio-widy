import { useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Marquee from "react-fast-marquee";
import CertificateModal from "./CertificateModal";
import { config } from "../config";
import "./styles/Awards.css";

const Awards = () => {
  const [activeCertificate, setActiveCertificate] = useState<number | null>(
    null
  );

  useEffect(() => {
    const context = gsap.context(() => {
      gsap.fromTo(
        ".awards-row",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.06,
          ease: "power3.out",
          scrollTrigger: { trigger: ".awards-list", start: "top 80%" },
        }
      );

      ScrollTrigger.create({
        trigger: ".awards-section",
        start: "top 80%",
        endTrigger: ".awards-marquee",
        end: "top 85%",
        toggleClass: { targets: ".icons-section", className: "icons-on-band" },
      });
    });
    return () => context.revert();
  }, []);

  return (
    <section className="awards-section" id="awards">
      <div className="section-container awards-container">
        <h2>
          Honours <span>&amp;</span> Awards
        </h2>
        <ul className="awards-list">
          {config.awards.map((award, index) => (
            <li className="awards-row" key={index}>
              <span className="awards-year">{award.year}</span>
              <span className="awards-title">{award.title}</span>
              <span className="awards-detail">{award.detail}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="awards-marquee">
        <Marquee
          speed={35}
          pauseOnHover
          autoFill
          play={activeCertificate === null}
        >
          {config.certificates.map((certificate, index) => (
            <button
              type="button"
              className="awards-cert"
              key={certificate.image}
              onClick={() => setActiveCertificate(index)}
              aria-label={`View certificate: ${certificate.alt}`}
            >
              <img
                src={`/images/certificates/${certificate.image}.webp`}
                alt=""
                decoding="async"
              />
            </button>
          ))}
        </Marquee>
      </div>
      {activeCertificate !== null && (
        <CertificateModal
          certificates={config.certificates}
          index={activeCertificate}
          onChange={setActiveCertificate}
          onClose={() => setActiveCertificate(null)}
        />
      )}
    </section>
  );
};

export default Awards;
