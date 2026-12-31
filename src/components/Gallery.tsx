import { useState } from "react";
import { MdPictureAsPdf } from "react-icons/md";
import type { Photo } from "../config";
import ImageViewer from "./ImageViewer";

interface Props {
  photos: Photo[];
  className?: string;
}

// A collage whose layout follows the photo count; each opens the viewer.
const Gallery = ({ photos, className = "" }: Props) => {
  const [active, setActive] = useState<number | null>(null);
  if (photos.length === 0) return null;
  // PDF tiles open the file, so the viewer only steps through photos.
  const viewable = photos.filter((photo) => !photo.file);
  // Columns sized by image shape give every tile the same height, uncropped.
  const columns = photos.every((photo) => photo.ratio)
    ? photos.map((photo) => `minmax(0, ${photo.ratio}fr)`).join(" ")
    : undefined;

  return (
    <>
      <div
        className={`gallery gallery-${Math.min(photos.length, 4)} ${className}`}
        style={{ gridTemplateColumns: columns }}
      >
        {photos.map((photo) => {
          const image = (
            <img
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
              decoding="async"
              style={{ objectPosition: photo.position }}
            />
          );
          return photo.file ? (
            <a
              className="gallery-item gallery-file"
              key={photo.src}
              style={{ aspectRatio: photo.ratio }}
              href={photo.file}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open PDF: ${photo.alt}`}
              data-cursor="disable"
            >
              {image}
              <span className="gallery-file-badge" aria-hidden="true">
                <MdPictureAsPdf /> PDF
              </span>
            </a>
          ) : (
            <button
              type="button"
              className="gallery-item"
              key={photo.src}
              style={{ aspectRatio: photo.ratio }}
              onClick={() => setActive(viewable.indexOf(photo))}
              aria-label={`View photo: ${photo.alt}`}
              data-cursor="disable"
            >
              {image}
            </button>
          );
        })}
      </div>
      {active !== null && (
        <ImageViewer
          images={viewable}
          index={active}
          onChange={setActive}
          onClose={() => setActive(null)}
        />
      )}
    </>
  );
};

export default Gallery;
