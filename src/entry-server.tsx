import { renderToString } from "react-dom/server";
import App from "./App";

// Used at build time by scripts/prerender.mjs to fill #root with real HTML.
export const render = () => renderToString(<App />);
