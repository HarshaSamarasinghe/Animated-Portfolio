import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const rootDir = path.dirname(fileURLToPath(import.meta.url));
const imageContainerDir = path.resolve(rootDir, 'image_container');

const MIME_TYPES: Record<string, string> = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
};

const FRAME_URL_RE = /^\/image_container\/([a-zA-Z0-9._-]+\.(?:png|jpe?g|webp))$/;

function serveImageContainerMiddleware(
  req: IncomingMessage,
  res: ServerResponse,
  next: () => void
): void {
  const rawUrl = req.url ?? '';
  const pathname = rawUrl.split('?')[0];
  const match = FRAME_URL_RE.exec(pathname);
  if (!match) {
    next();
    return;
  }

  const filePath = path.join(imageContainerDir, match[1]);
  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      next();
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    res.statusCode = 200;
    res.setHeader('Content-Type', MIME_TYPES[ext] ?? 'application/octet-stream');
    res.setHeader('Content-Length', stats.size);
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    res.setHeader('Access-Control-Allow-Origin', '*');

    const stream = fs.createReadStream(filePath);
    stream.on('error', () => {
      if (!res.headersSent) res.statusCode = 500;
      res.end();
    });
    stream.pipe(res);
  });
}

function imageContainerPlugin(): Plugin {
  let outDir = path.resolve(rootDir, 'dist');

  return {
    name: 'serve-and-copy-image-container',
    configResolved(config) {
      outDir = path.resolve(rootDir, config.build.outDir);
    },
    configureServer(server) {
      server.middlewares.use(serveImageContainerMiddleware);
    },
    configurePreviewServer(server) {
      server.middlewares.use(serveImageContainerMiddleware);
    },
    closeBundle() {
      if (!fs.existsSync(imageContainerDir)) return;
      const targetDir = path.join(outDir, 'image_container2');
      fs.mkdirSync(targetDir, { recursive: true });
      fs.cpSync(imageContainerDir, targetDir, { recursive: true });
    },
  };
}

export default defineConfig({
  plugins: [react(), imageContainerPlugin()],
  assetsInclude: ['**/*.pdf'],
  server: {
    port: 3000,
    open:true
  },
  preview: {
    port: 3000,
  },
});
