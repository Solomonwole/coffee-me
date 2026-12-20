import { createServer } from "node:http";

const port = Number(process.env.API_PORT ?? 4000);

const server = createServer((req, res) => {
  if (req.method === "GET" && req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ status: "ok" }));
    return;
  }

  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ error: { code: "NOT_FOUND", message: "Route not found" } }));
});

server.listen(port, () => {
  // eslint-disable-next-line no-console
  console.info(`API server running on port http://localhost:${port}`);
});

// Docker sends SIGTERM on stop. Clean close so `docker compose down` is fast.
const shutdown = () => server.close(() => process.exit(0));

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
