
import express from 'express';
import chalk from 'chalk';
import { renderTemplate } from './template.js';

/**
 * Build express server from config
 */
export function buildServer(conf) {
  const app = express();
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  const routes = conf.routes || [];
  for (const r of routes) {
    const method = (r.method || 'GET').toLowerCase();
    const path = r.path;
    if (!app[method]) {
      console.warn('未知方法', method, '-> 使用 GET');
    }
    const handler = async (req, res) => {
      try {
        const ctx = {
          params: req.params,
          query: req.query,
          body: req.body,
          headers: req.headers,
          now: new Date().toISOString()
        };

        if (r.delay_ms) await new Promise(s => setTimeout(s, Number(r.delay_ms)));

        // Headers
        const headers = r.headers || {};
        for (const [k, v] of Object.entries(headers)) {
          res.setHeader(k, renderTemplate(v, ctx));
        }

        // Status
        const status = r.status || 200;
        res.status(status);

        // Body
        let body = r.body ?? '';
        if (typeof body !== 'string') body = JSON.stringify(body);
        const out = renderTemplate(body, ctx);
        res.send(out);
      } catch (e) {
        res.status(500).send(String(e));
      }
    };

    app[method] ? app[method](path, handler) : app.get(path, handler);
    console.log(chalk.green(`[route] ${method.toUpperCase()} ${path}`));
  }

  // fallback
  app.use((req,res)=> res.status(404).send('yamock: route not found'));

  return app;
}
