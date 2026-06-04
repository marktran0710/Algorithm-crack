import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, sep } from "node:path";

const port = Number(process.env.PORT || 5500);
const host = "127.0.0.1";
const root = process.cwd();

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml"
};

createServer((request, response) => {
  const url = new URL(request.url || "/", `http://${host}:${port}`);
  if (url.pathname === "/") {
    response.writeHead(302, { location: "/hautran/" });
    response.end();
    return;
  }

  const requestedPath = decodeURIComponent(url.pathname);
  let filePath = normalize(join(root, requestedPath));

  if (!filePath.startsWith(root + sep) && filePath !== root) {
    response.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
    response.end("Not found");
    return;
  }

  if (existsSync(filePath) && statSync(filePath).isDirectory()) {
    if (!url.pathname.endsWith("/")) {
      response.writeHead(302, { location: `${url.pathname}/` });
      response.end();
      return;
    }
    filePath = join(filePath, "index.html");
  }

  if (!existsSync(filePath) || !statSync(filePath).isFile()) {
    response.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
    response.end("Not found");
    return;
  }

  response.writeHead(200, {
    "cache-control": "no-store",
    "content-type": types[extname(filePath)] || "application/octet-stream"
  });
  createReadStream(filePath).pipe(response);
}).listen(port, host, () => {
  console.log(`Algorithm Crack running at http://${host}:${port}`);
});
