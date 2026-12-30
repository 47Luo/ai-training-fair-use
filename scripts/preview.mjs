import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, resolve } from "node:path";
const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
createServer(async (req, res) => {
  const p = new URL(req.url, "http://localhost").pathname;
  if (p === "/" && base) {
    res.writeHead(302, { location: base + "/" });
    res.end();
    return;
  }
  const f = resolve(
    "out",
    "." +
      decodeURIComponent(p.slice(base.length)) +
      (p.endsWith("/") ? "index.html" : ""),
  );
  try {
    if (!p.startsWith(base + "/") || !f.startsWith(resolve("out") + "/"))
      throw Error();
    const content = await readFile(f);
    res.setHeader(
      "content-type",
      {
        ".css": "text/css",
        ".js": "application/javascript",
        ".html": "text/html; charset=utf-8",
        ".wasm": "application/wasm",
        ".json": "application/json",
      }[extname(f)] || "application/octet-stream",
    );
    res.end(content);
  } catch {
    res.writeHead(404);
    res.end();
  }
}).listen(4192, "127.0.0.1");
