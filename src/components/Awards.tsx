import { useState } from "react";
import Marquee from "react-fast-marquee";
import { MdGridView, MdPause, MdPlayArrow, MdViewCarousel } from "react-icons/md";
import ImageViewer, { type ViewerImage } from "./ImageViewer";
import { config, type CertificateGroup } from "../config";
import "./styles/Awards.css";

type Filter = "all" | CertificateGroup;
type View = "scroll" | "grid";

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "awards", label: "Awards" },
  { id: "delegate", label: "Delegate" },
  { id: "courses", label: "Courses" },
];

// Thumbnails show in the band; the viewer swaps in the full-size scan.
const certificates = config.certificates.map((certificate) => ({
  group: certificate.group,
  src: `/images/certificates/${certificate.image}.webp`,
  full: `/images/certificates/full/${certificate.image}.webp`,
  alt: certificate.alt,
}));

const countOf = (filter: Filter) =>
  filter === "all"
    ? certificates.length
    : certificates.filter((certificate) => certificate.group === filter).length;

// Visitors who ask for less motion start on the still grid.
const prefersStill = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const Awards = () => {
  const [filter, setFilter] = useState<Filter>("all");
  const [view, setView] = useState<View>(() => (prefersStill() ? "grid" : "scroll"));
  const [paused, setPaused] = useState(false);
  const [active, setActive] = useState<number | null>(null);

  const shown: ViewerImage[] =
    filter === "all"
      ? certificates
      : certificates.filter((certificate) => certificate.group === filter);

  const thumb = (certificate: ViewerImage, index: number) => (
    <button
      type="button"
      className="awards-cert"
      key={certificate.src}
      onClick={() => setActive(index)}
      aria-label={`View certificate: ${certificate.alt}`}
      data-cursor="disable"
    >
      <img src={certificate.src} alt={certificate.alt} decoding="async" />
    </button>
  );

  return (
    <section className="awards-section band" id="awards">
      <div className="section-container awards-container">
        <h2 className="section-heading band-heading reveal">
          Awards <span>&amp;</span> Certificates
        </h2>

        <div className="awards-controls">
          <div className="awards-filters" role="group" aria-label="Filter certificates">
            {FILTERS.map(({ id, label }) => (
              <button
                type="button"
                key={id}
                className="awards-chip"
                aria-pressed={filter === id}
                onClick={() => setFilter(id)}
              >
                {label}
                <span className="awards-chip-count">{countOf(id)}</span>
              </button>
            ))}
          </div>

          <div className="awards-tools">
            {view === "scroll" && (
              <button
                type="button"
                className="awards-tool"
                onClick={() => setPaused((value) => !value)}
                aria-label={
                  paused ? "Play the scrolling certificates" : "Pause the scrolling certificates"
                }
              >
                {paused ? <MdPlayArrow aria-hidden="true" /> : <MdPause aria-hidden="true" />}
              </button>
            )}
            <div className="awards-views" role="group" aria-label="Certificate layout">
              <button
                type="button"
                className="awards-tool"
                aria-pressed={view === "scroll"}
                aria-label="Scrolling view"
                onClick={() => setView("scroll")}
              >
                <MdViewCarousel aria-hidden="true" />
              </button>
              <button
                type="button"
                className="awards-tool"
                aria-pressed={view === "grid"}
                aria-label="Grid view"
                onClick={() => setView("grid")}
              >
                <MdGridView aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {view === "scroll" ? (
        <div className="awards-marquee">
          {/* Remount per filter so the marquee re-measures its new length. */}
          <Marquee
            key={filter}
            speed={35}
            pauseOnHover
            autoFill
            play={!paused && active === null}
          >
            {shown.map(thumb)}
          </Marquee>
        </div>
      ) : (
        <div className="section-container awards-container">
          <div className="awards-grid" key={filter}>
            {shown.map(thumb)}
          </div>
        </div>
      )}

      {active !== null && (
        <ImageViewer
          images={shown}
          index={active}
          onChange={setActive}
          onClose={() => setActive(null)}
        />
      )}
    </section>
  );
};

export default Awards;
