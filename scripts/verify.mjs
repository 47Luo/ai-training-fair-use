import fs from "node:fs";
import path from "node:path";
const pre = process.env.NEXT_PUBLIC_BASE_PATH || "";
const paths = fs
  .readdirSync("out", { recursive: true })
  .filter((p) => p.endsWith("index.html") && !p.includes("404"));
if (paths.length < 16) throw Error("missing pages");
for (const p of paths) {
  const s = fs.readFileSync("out/" + p, "utf8");
  if (/学\s*号|\/Users\/|\.docx|[0-9]{10}学号/.test(s))
    throw Error("private material " + p);
  for (const m of s.matchAll(/href="(\/[^"]*)"/g)) {
    const [u, id] = m[1].split("#");
    if (!u.startsWith(pre)) throw Error("invalid base " + u);
    const f = path.join(
      "out",
      u.slice(pre.length),
      u.endsWith("/") ? "index.html" : "",
    );
    if (!fs.existsSync(f)) throw Error("broken link " + p + " " + f);
    if (
      id &&
      id !== "main" &&
      !u.endsWith("/argument/") &&
      !fs.readFileSync(f, "utf8").includes('id="' + id + '"')
    )
      throw Error("missing anchor " + u + " " + id);
  }
}
console.log("Checked links and privacy on", paths.length, "pages");
