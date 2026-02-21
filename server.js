const express = require("express");
const http = require("http");
const path = require("path");
const { createBareServer } = require("bare-server-node");

const app = express();
const bareServer = createBareServer("/bare/");
const PORT = process.env.PORT || 8080;

// Serve static files from public directory
app.use(express.static(path.join(__dirname, "static")));

// Serve Scramjet bundle from node_modules (if installed) or CDN fallback
app.use("/scramjet/", express.static(
  path.join(__dirname, "node_modules/scramjet-core/dist"),
  { fallthrough: true }
));

// Health check endpoint
app.get("/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Create the HTTP server
const server = http.createServer((req, res) => {
  if (bareServer.shouldRoute(req)) {
    bareServer.routeRequest(req, res);
  } else {
    app(req, res);
  }
});

// Handle WebSocket upgrades for Bare server
server.on("upgrade", (req, socket, head) => {
  if (bareServer.shouldRoute(req)) {
    bareServer.routeUpgrade(req, socket, head);
  } else {
    socket.end();
  }
});

server.listen(PORT, () => {
  console.log(`\n🚀 Scramjet Proxy running at http://localhost:${PORT}`);
  console.log(`   Bare server active at /bare/`);
  console.log(`   Scramjet worker at /scramjet/`);
  console.log(`\nPress Ctrl+C to stop.\n`);
});
