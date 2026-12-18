// servidor.ts — local HTTP server, 127.0.0.1 only, zero dependencies.
import { createServer, type Server } from "node:http";
import { analyze, DEMO, type Input } from "./core.ts";
import { paginaHtml } from "./pagina.ts";

export const PORTA = 18370;
export function criarServidor(): Server {
  return createServer((req, res) => {
    const url = req.url || "/";
    if (url === "/") {
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(paginaHtml());
    } else if (url === "/api/health") {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ ok: true, agente: "ara1837", porta: PORTA }));
    } else if (url === "/api/demo") {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify(analyze(DEMO)));
    } else if ((url === "/api/analyze" || url === "/api/plan") && req.method === "POST") {
      let body = "";
      req.on("data", (c) => (body += c));
      req.on("end", () => {
        try {
          const input = JSON.parse(body) as Input;
          res.writeHead(200, { "Content-Type": "application/json" });
          res.end(JSON.stringify(analyze(input)));
        } catch {
          res.writeHead(400, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ error: "invalid JSON" }));
        }
      });
    } else {
      res.writeHead(404); res.end("not found");
    }
  });
}
export function servir(): void {
  criarServidor().listen(PORTA, "127.0.0.1", () =>
    console.log(`ARA 1837 at http://127.0.0.1:${PORTA}`));
}
