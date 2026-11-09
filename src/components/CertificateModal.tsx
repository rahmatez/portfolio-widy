import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent as ReactKeyboardEvent, TouchEvent } from "react";
import { createPortal } from "react-dom";
import { MdChevronLeft, MdChevronRight, MdClose } from "react-icons/md";
import { lenis } from "./Navbar";
import "./styles/CertificateModal.css";

export interface Certificate {
  image: string;
  alt: string;
}

interface Props {
  certificates: Certificate[];
  index: number;
  onChange: (index: number) => void;
  onClose: () => void;
}

const SWIPE_DISTANCE = 50;

const thumbnailSrc = (certificate: Certificate) =>
  `/images/certificates/${certificate.image}.webp`;
const fullSrc = (certificate: Certificate) =>
  `/images/certificates/full/${certificate.image}.webp`;

const CertificateModal = ({
  certificates,
  index,
  onChange,
  onClose,
}: Props) => {
  const total = certificates.length;
  const certificate = certificates[index];
  const previousIndex = (index - 1 + total) % total;
  const nextIndex = (index + 1) % total;

  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);

  // Show the thumbnail at once, then swap in the sharp version when ready.
  const full = fullSrc(certificate);
  const displayedSrc =
    loadedSrc === full ? full : thumbnailSrc(certificate);

  useEffect(() => {
    let active = true;
    const image = new Image();
    image.onload = () => {
      if (active) setLoadedSrc(image.src.endsWith(full) ? full : null);
    };
    image.src = full;
    [previousIndex, nextIndex].forEach((neighbour) => {
      new Image().src = fullSrc(certificates[neighbour]);
    });
    return () => {
      active = false;
    };
  }, [full, certificates, previousIndex, nextIndex]);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    lenis?.stop();
    return () => {
      lenis?.start();
      previouslyFocused?.focus({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") onChange(previousIndex);
      if (event.key === "ArrowRight") onChange(nextIndex);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onChange, onClose, previousIndex, nextIndex]);

  const keepFocusInside = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Tab") return;
    const buttons = dialogRef.current?.querySelectorAll("button");
    if (!buttons?.length) return;
    const first = buttons[0];
    const last = buttons[buttons.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const onTouchStart = (event: TouchEvent) => {
    touchStartX.current =
      event.touches.length === 1 ? event.touches[0].clientX : null;
  };

  const onTouchEnd = (event: TouchEvent) => {
    const startX = touchStartX.current;
    touchStartX.current = null;
    // A zoomed-in viewer is panning to read, not asking for the next one.
    if (startX === null || (window.visualViewport?.scale ?? 1) > 1.01) return;
    const distance = event.changedTouches[0].clientX - startX;
    if (Math.abs(distance) < SWIPE_DISTANCE) return;
    onChange(distance > 0 ? previousIndex : nextIndex);
  };

  return createPortal(
    <div
      className="cert-modal"
      role="dialog"
      aria-modal="true"
      aria-label="Certificate viewer"
      ref={dialogRef}
      onKeyDown={keepFocusInside}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <button
        type="button"
        className="cert-modal-button cert-modal-close"
        onClick={onClose}
        aria-label="Close certificate"
        ref={closeRef}
      >
        <MdClose />
      </button>

      <button
        type="button"
        className="cert-modal-button cert-modal-previous"
        onClick={() => onChange(previousIndex)}
        aria-label="Previous certificate"
      >
        <MdChevronLeft />
      </button>

      <div
        className="cert-modal-stage"
        onClick={(event) => {
          if (event.target === event.currentTarget) onClose();
        }}
      >
        <img
          key={certificate.image}
          src={displayedSrc}
          alt={certificate.alt}
          draggable={false}
        />
      </div>

      <button
        type="button"
        className="cert-modal-button cert-modal-next"
        onClick={() => onChange(nextIndex)}
        aria-label="Next certificate"
      >
        <MdChevronRight />
      </button>

      <div className="cert-modal-caption" aria-live="polite">
        <p>{certificate.alt}</p>
        <span>
          {index + 1} / {total}
        </span>
      </div>
    </div>,
    document.body
  );
};

export default CertificateModal;
