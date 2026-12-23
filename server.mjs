// Keyframe Studio: serves the ready-built app in ./app on this computer.
// No packages to install: only Node's own modules.
//
// Usage: node server.mjs [--port 4173] [--lan] [--open]
//   --port  the first port to try; the next free one is used if it is taken
//   --lan   also answer other computers on the network (some features are off
//           there: browsers only allow them on this computer's own address)
//   --open  open the browser once the server is up
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const option = (name, fallback) => {
  const at = args.indexOf(name);
  return at >= 0 && args[at + 1] ? args[at + 1] : fallback;
};

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), 'app');
const firstPort = Number(option('--port', '4173'));
const lan = flag('--lan');
const host = lan ? '0.0.0.0' : '127.0.0.1';

if (!fs.existsSync(path.join(root, 'index.html'))) {
  console.error(`The app is missing: ${path.join(root, 'index.html')} was not found.`);
  process.exit(1);
}
if (!Number.isInteger(firstPort) || firstPort < 1 || firstPort > 65535) {
  console.error(`"${option('--port', '')}" is not a port number.`);
  process.exit(1);
}

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.webp': 'image/webp',
  '.ico': 'image/x-icon', '.woff': 'font/woff', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.otf': 'font/otf',
  '.wasm': 'application/wasm', '.txt': 'text/plain; charset=utf-8', '.mp4': 'video/mp4', '.webm': 'video/webm',
};

// The app's own CSP is a meta tag in index.html, and a meta policy cannot stop
// another site from framing the editor. These headers do: no page may embed it.
const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'Content-Security-Policy': "frame-ancestors 'none'",
  'X-Frame-Options': 'DENY',
};

const send = (res, status, body, type, extra = {}) => {
  res.writeHead(status, { 'Content-Type': type, ...SECURITY_HEADERS, ...extra });
  res.end(body);
};

const server = http.createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    send(res, 405, 'method not allowed', TYPES['.txt'], { Allow: 'GET, HEAD' });
    return;
  }
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  } catch {
    send(res, 400, 'bad request', TYPES['.txt']);
    return;
  }
  let file = path.normalize(path.join(root, pathname));
  // Only files inside ./app: no parent folder, no hidden file.
  const inside = file === root || file.startsWith(root + path.sep);
  if (!inside || path.relative(root, file).split(path.sep).some((part) => part.startsWith('.'))) {
    send(res, 403, 'forbidden', TYPES['.txt']);
    return;
  }
  if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    // A missing file is a 404; any other address opens the app.
    if (path.extname(pathname)) {
      send(res, 404, 'not found', TYPES['.txt']);
      return;
    }
    file = path.join(root, 'index.html');
  }
  const ext = path.extname(file).toLowerCase();
  const body = fs.readFileSync(file);
  send(res, 200, req.method === 'HEAD' ? undefined : body, TYPES[ext] || 'application/octet-stream', {
    'Cache-Control': ext === '.html' ? 'no-store' : 'public, max-age=31536000, immutable',
    'Content-Length': body.length,
  });
});

const openBrowser = (url) => {
  const command = process.platform === 'win32' ? 'cmd' : process.platform === 'darwin' ? 'open' : 'xdg-open';
  const commandArgs = process.platform === 'win32' ? ['/c', 'start', '""', url] : [url];
  try {
    spawn(command, commandArgs, { detached: true, stdio: 'ignore', windowsVerbatimArguments: true }).unref();
  } catch {
    // Opening the browser is a convenience; the address is printed anyway.
  }
};

const listen = (port, triesLeft) => {
  server.once('error', (error) => {
    if (error.code === 'EADDRINUSE' && triesLeft > 0) {
      listen(port + 1, triesLeft - 1);
      return;
    }
    console.error(error.code === 'EADDRINUSE' ? `Ports ${firstPort}-${port} are all in use. Try: start.bat --port 5500` : String(error));
    process.exit(1);
  });
  server.listen(port, host, () => {
    const local = `http://127.0.0.1:${port}/`;
    console.log('');
    console.log('  Keyframe Studio is running.');
    console.log(`  Open: ${local}`);
    if (lan) {
      const addresses = Object.values(os.networkInterfaces()).flat()
        .filter((entry) => entry && entry.family === 'IPv4' && !entry.internal)
        .map((entry) => `http://${entry.address}:${port}/`);
      for (const address of addresses) console.log(`  On the network: ${address}`);
      console.log('  (On a network address the browser turns off saving media and the clipboard; use the local address for those.)');
    }
    console.log('');
    console.log('  Keep this window open while you use it. Close it (or press Ctrl+C) to stop.');
    console.log('');
    if (flag('--open')) openBrowser(local);
  });
};

listen(firstPort, 10);
