// Puts the rendered page into dist/index.html so crawlers that do not run
// JavaScript still see the full content.
import { readFile, rm, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const indexPath = `${root}dist/index.html`;
const serverDir = `${root}dist-ssr`;

const { render } = await import(`${serverDir}/entry-server.js`);
const html = await readFile(indexPath, "utf8");
const marker = '<div id="root"></div>';
if (!html.includes(marker)) throw new Error("prerender: #root not found in dist/index.html");

await writeFile(indexPath, html.replace(marker, `<div id="root">${render()}</div>`));
await rm(serverDir, { recursive: true, force: true });
console.log("prerender: dist/index.html filled");
