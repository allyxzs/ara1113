import { createServer, type Server } from "node:http";
import { analyze, DEMO_INPUT } from "./core.ts";
import { paginaHtml } from "./pagina.ts";

export const PORT = 11130;

function json(res: import("node:http").ServerResponse, code: number, body: unknown): void {
  const text = JSON.stringify(body);
  res.writeHead(code, { "Content-Type": "application/json; charset=utf-8" });
  res.end(text);
}

export function createApp(): Server {
  return createServer((req, res) => {
    const url = req.url || "/";
    if (req.method === "GET" && url === "/") {
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(paginaHtml());
    } else if (req.method === "GET" && url === "/api/health") {
      json(res, 200, { ok: true, agente: "ara1113", porta: PORT });
    } else if (req.method === "GET" && url === "/api/demo") {
      json(res, 200, analyze({ ...DEMO_INPUT }));
    } else if (req.method === "POST" && url === "/api/analyze") {
      let data = "";
      req.on("data", (c) => { data += c; if (data.length > 100000) req.destroy(); });
      req.on("end", () => {
        try { json(res, 200, analyze(JSON.parse(data || "{}"))); }
        catch (e) { json(res, 400, { error: String((e as Error).message || e) }); }
      });
    } else {
      json(res, 404, { error: "not found" });
    }
  });
}

export function serve(port: number = PORT): Server {
  const server = createApp();
  server.listen(port, "127.0.0.1", () => {
    console.log("ARA 1113 Daily Movement Support at http://127.0.0.1:" + port);
  });
  return server;
}
