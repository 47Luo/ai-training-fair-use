import { writeFileSync } from "node:fs";
const mode = process.env.SITE_MODE === "public" ? "public" : "private";
writeFileSync(
  "out/robots.txt",
  "User-agent: *\n" +
    (process.env.INDEX_SITE === "yes" && mode === "public"
      ? "Allow"
      : "Disallow") +
    ": /\n",
);
writeFileSync("out/.nojekyll", "");
