import { createServer } from "node:http";

const port = Number(process.env.WEB_PORT ?? 3000);

const server = createServer((_req, res) => {
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end("<h1>Coffee Me</h1><p>Web placeholder. Next.js arrives in CM-13.</p>");
});

server.listen(port, () => {
  // eslint-disable-next-line no-console -- replaced by Next.js in CM-13
  console.info(`Web listening on http://localhost:${port}`);
});

const shutdown = () => server.close(() => process.exit(0));
process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);
