# NEXUS — Scramjet Web Proxy

A powerful, self-hosted web proxy built on [Scramjet](https://github.com/MercuryWorkshop/scramjet) and [bare-server-node](https://github.com/tomphttp/bare-server-node).

![Preview](https://img.shields.io/badge/status-active-00d4ff?style=flat-square)
![Node](https://img.shields.io/badge/node-%3E%3D18-00d97e?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-7b2fff?style=flat-square)

## Features

- ⚡ **Scramjet engine** — next-gen URL rewriting, faster and more compatible than Ultraviolet
- 🔒 **Bare Server Node** — raw HTTP/WebSocket tunneling with no CORS restrictions
- 🌐 **Full compatibility** — works with SPAs, WebSockets, streaming media, and JS-heavy apps
- 🎨 **Sleek UI** — cyberpunk-themed interface with quick-access shortcuts

## Quick Start

### 1. Clone the repo

```bash
git clone https://github.com/YOUR_USERNAME/scramjet-proxy.git
cd scramjet-proxy
```

### 2. Install dependencies

```bash
npm install
```

### 3. Copy Scramjet dist files

After install, copy the Scramjet worker files to `/static/scramjet/`:

```bash
mkdir -p static/scramjet
cp node_modules/scramjet-core/dist/* static/scramjet/
```

> **Note:** The Scramjet package name may vary. Check `node_modules/` after install and adjust the path accordingly. The official package is available at [github.com/MercuryWorkshop/scramjet](https://github.com/MercuryWorkshop/scramjet).

### 4. Start the server

```bash
npm start
```

Open [http://localhost:8080](http://localhost:8080) in your browser.

## Deployment

### Render / Railway / Heroku

Set the `PORT` environment variable — the server automatically uses `process.env.PORT`.

```
PORT=3000 npm start
```

### Cloudflare Tunnels (recommended for production)

1. Install `cloudflared`
2. Run `cloudflared tunnel --url http://localhost:8080`
3. You'll get a public HTTPS URL instantly

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
RUN npm install
RUN mkdir -p static/scramjet && cp node_modules/scramjet-core/dist/* static/scramjet/ 2>/dev/null || true
EXPOSE 8080
CMD ["npm", "start"]
```

## Configuration

Edit `server.js` to change:

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | `8080` | Server port |
| `/bare/` | `/bare/` | Bare server mount path |
| `/scramjet/` | `/scramjet/` | Scramjet asset path |

Edit `static/index.html` → `SCRAMJET_CONFIG` to change:

| Option | Default | Description |
|--------|---------|-------------|
| `codec` | `plain` | Encoding: `plain`, `base64`, or `xor` |
| `prefix` | `/scramjet/` | Proxy URL prefix |

## Architecture

```
Browser → Express Server
             ├── /bare/*       → bare-server-node (HTTP/WS tunneling)
             ├── /scramjet/*   → Scramjet worker scripts (static)
             └── /*            → Static frontend (index.html)
```

When a user navigates to a URL:
1. Scramjet encodes the target URL
2. The service worker intercepts requests
3. Bare Server proxies them to the real server
4. Scramjet rewrites all internal links/assets on the fly

## Legal Notice

This software is intended for **educational purposes** and to bypass legitimate network restrictions (e.g., school/work filters for personal use). Do not use this to access illegal content or violate third-party Terms of Service. You are responsible for how you use this tool.

## Credits

- [Scramjet](https://github.com/MercuryWorkshop/scramjet) by Mercury Workshop
- [Bare Server Node](https://github.com/tomphttp/bare-server-node) by TOMPHTTP
