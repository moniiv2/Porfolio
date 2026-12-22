import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  extractClientIp,
  handleContactSubmission,
} from './server/contactHandler.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const HOST = '0.0.0.0';
const isProduction = process.env.NODE_ENV === 'production';

async function startServer(): Promise<void> {
  const app = express();
  app.disable('x-powered-by');

  app.use('/api', (_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Cache-Control', 'no-store');
    next();
  });

  app.use(express.json({ limit: '16kb' }));

  // Clean JSON error response for malformed or oversized request bodies
  app.use(
    (
      err: unknown,
      req: express.Request,
      res: express.Response,
      next: express.NextFunction
    ) => {
      if (req.path.startsWith('/api/') && err && typeof err === 'object') {
        const status =
          'status' in err && typeof err.status === 'number' ? err.status : 400;
        const type =
          'type' in err && typeof err.type === 'string' ? err.type : '';
        if (type === 'entity.too.large' || status === 413) {
          res.status(413).json({
            ok: false,
            error: 'Your message payload is too large. Please shorten your note.',
          });
          return;
        }
        if (err instanceof SyntaxError || type === 'entity.parse.failed') {
          res.status(400).json({
            ok: false,
            error: 'Invalid request body. Please refresh and try again.',
          });
          return;
        }
      }
      next(err);
    }
  );

  app.post('/api/contact', async (req, res) => {
    try {
      const clientIp = extractClientIp(
        req.headers['x-forwarded-for'],
        req.socket.remoteAddress
      );
      const result = await handleContactSubmission({
        body: req.body,
        clientIp,
      });

      if (result.headers) {
        for (const [key, value] of Object.entries(result.headers)) {
          res.setHeader(key, value);
        }
      }
      res.status(result.status).json(result.body);
    } catch {
      console.error('[contact] Unexpected error inside Express route handler.');
      res.status(500).json({
        ok: false,
        error: 'Something went wrong while sending your note. Please try again.',
      });
    }
  });

  // Never fall through to SPA HTML for unknown API routes
  app.all('/api/{*splat}', (_req, res) => {
    res.status(404).json({ ok: false, error: 'API endpoint not found.' });
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('{*splat}', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, HOST, () => {
    console.log(`Server listening on http://${HOST}:${PORT}`);
  });
}

startServer().catch(() => {
  console.error('Failed to start server.');
  process.exit(1);
});
