import { useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent } from "react";
import type { Entry } from "../config";
import Gallery from "./Gallery";
import "./styles/Explorer.css";

interface Props {
  entries: Entry[];
  // Accessible name of the list, and the id prefix for its tabs and panels.
  label: string;
  id: string;
  // "index": a list on the left, the chosen entry on the right.
  // "tabs": the entries side by side, the chosen one opening below them.
  layout?: "index" | "tabs";
}

const NARROW = "(max-width: 900px)";

const pad = (n: number) => String(n).padStart(2, "0");
const yearOf = (period: string) => period.match(/\d{4}/)?.[0] ?? "";

// Pick an entry to read it. On narrow screens both layouts read as an
// accordion, each entry opening under its own title.
const EntryExplorer = ({ entries, label, id, layout = "index" }: Props) => {
  const [active, setActive] = useState<number | null>(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const isIndex = layout === "index";

  const select = (index: number, focus = false) => {
    setActive(index);
    if (focus) tabs.current[index]?.focus();
  };

  const onTabClick = (index: number) => {
    const narrow = window.matchMedia(NARROW).matches;
    // On phones a second tap folds the open entry away again.
    if (narrow && index === active) {
      setActive(null);
      return;
    }
    setActive(index);
    if (narrow) {
      requestAnimationFrame(() =>
        tabs.current[index]?.scrollIntoView({ block: "start", behavior: "smooth" })
      );
    }
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = entries.length - 1;
    const next = index === last ? 0 : index + 1;
    const prev = index === 0 ? last : index - 1;
    const moves: Record<string, number> = {
      ArrowDown: next,
      ArrowRight: next,
      ArrowUp: prev,
      ArrowLeft: prev,
      Home: 0,
      End: last,
    };
    if (event.key in moves) {
      event.preventDefault();
      select(moves[event.key], true);
    }
  };

  const step = (delta: number) => {
    if (active === null) return;
    select((active + delta + entries.length) % entries.length);
  };

  // In the index layout the open panel spans every row beside the list; the
  // spare last row soaks up its height so the list rows stay compact.
  const listStyle: CSSProperties | undefined = isIndex
    ? { gridTemplateRows: `repeat(${entries.length}, auto) 1fr` }
    : { gridTemplateColumns: `repeat(${entries.length}, minmax(0, 1fr))` };
  const panelStyle: CSSProperties | undefined = isIndex
    ? { gridRow: `1 / ${entries.length + 2}` }
    : undefined;

  return (
    <div
      className={`xp xp--${layout} reveal`}
      role="tablist"
      aria-orientation={isIndex ? "vertical" : "horizontal"}
      aria-label={label}
      style={listStyle}
    >
      {entries.map((entry, index) => {
        const open = index === active;
        return (
          <div className="xp-row" key={entry.title}>
            <button
              ref={(el) => {
                tabs.current[index] = el;
              }}
              type="button"
              role="tab"
              id={`${id}-tab-${index}`}
              className={`xp-tab${open ? " is-active" : ""}`}
              aria-selected={open}
              aria-expanded={open}
              aria-controls={`${id}-panel-${index}`}
              tabIndex={open || (active === null && index === 0) ? 0 : -1}
              onClick={() => onTabClick(index)}
              onKeyDown={(event) => onKeyDown(event, index)}
            >
              <span className="xp-tab-year">
                {isIndex ? yearOf(entry.period) : pad(index + 1)}
              </span>
              <span className="xp-tab-body">
                <span className="xp-tab-title">{entry.title}</span>
                {!isIndex && (
                  <span className="xp-tab-period">{entry.period}</span>
                )}
              </span>
              <span className="xp-tab-mark" aria-hidden="true" />
            </button>

            {open && (
              <div
                className="xp-panel"
                role="tabpanel"
                id={`${id}-panel-${index}`}
                aria-labelledby={`${id}-tab-${index}`}
                style={panelStyle}
              >
                <div className="xp-panel-text">
                  <div className="xp-panel-top">
                    <span className="xp-count">
                      <strong>{pad(index + 1)}</strong> / {pad(entries.length)}
                    </span>
                    <div className="xp-steps">
                      <button
                        type="button"
                        className="xp-step"
                        onClick={() => step(-1)}
                        aria-label="Previous"
                      >
                        ←
                      </button>
                      <button
                        type="button"
                        className="xp-step"
                        onClick={() => step(1)}
                        aria-label="Next"
                      >
                        →
                      </button>
                    </div>
                  </div>
                  <h3 className="entry-title xp-title">{entry.title}</h3>
                  <p className="entry-meta">
                    {entry.period}
                    {entry.location && ` | ${entry.location}`}
                  </p>
                  <ul className="entry-points xp-points">
                    {entry.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
                <Gallery photos={entry.photos} className="xp-gallery" />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default EntryExplorer;
