import type { Entry } from "../config";
import Gallery from "./Gallery";

interface Props {
  entries: Entry[];
  // Show "01", "02"… beside each title.
  numbered?: boolean;
}

// One row per experience or internship: details on one side, photos on the
// other, alternating sides down the list on wide screens.
const EntryList = ({ entries, numbered = false }: Props) => {
  return (
    <div className="entry-list">
      {entries.map((entry, index) => (
        <article className="entry reveal" key={entry.title}>
          <div className="entry-text">
            {numbered && (
              <span className="entry-number">
                {String(index + 1).padStart(2, "0")}
              </span>
            )}
            <h3 className="entry-title">{entry.title}</h3>
            <p className="entry-meta">
              {entry.period}
              {entry.location && ` | ${entry.location}`}
            </p>
            <ul className="entry-points">
              {entry.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
          <Gallery photos={entry.photos} className="entry-gallery" />
        </article>
      ))}
    </div>
  );
};

export default EntryList;
