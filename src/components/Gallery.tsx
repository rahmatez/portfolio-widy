import { useState } from "react";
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

  return (
    <>
      <div
        className={`gallery gallery-${Math.min(photos.length, 4)} ${className}`}
      >
        {photos.map((photo, index) => (
          <button
            type="button"
            className="gallery-item"
            key={photo.src}
            onClick={() => setActive(index)}
            aria-label={`View photo: ${photo.alt}`}
            data-cursor="disable"
          >
            <img
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
              decoding="async"
              style={photo.position ? { objectPosition: photo.position } : undefined}
            />
          </button>
        ))}
      </div>
      {active !== null && (
        <ImageViewer
          images={photos}
          index={active}
          onChange={setActive}
          onClose={() => setActive(null)}
        />
      )}
    </>
  );
};

export default Gallery;
