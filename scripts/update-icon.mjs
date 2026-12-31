import { readFileSync, writeFileSync } from "node:fs";

// Preserve the supplied logo's artwork and aspect ratio in the site icon.
const logo = readFileSync("public/sbn-logo.webp.png").toString("base64");
writeFileSync("app/icon.svg", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3292 833"><image width="3292" height="833" href="data:image/png;base64,${logo}"/></svg>\n`);
