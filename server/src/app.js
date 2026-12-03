import express from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import { SERVER_CONFIG, EVENTS } from './constants/index.js';
import { loadUsers, loadUsage } from './utils/data.js';
import { filterUsage, aggregateUsage } from './utils/usage.js';
import { requireAuth } from './middleware/auth.js';
export function createApp() {
  const app = express();
  app.use(cors({origin: SERVER_CONFIG.clientOrigin})); app.use(express.json());
  app.post('/api/auth/login', async (req, res) => {
    const {email, password} = req.body || {};
    const user = (await loadUsers()).find((item) => item.email.toLowerCase() === String(email || '').toLowerCase() && item.status === 1);
    if (!user || password !== SERVER_CONFIG.demoPassword) return res.status(401).json({error: 'Invalid email or password'});
    const token = jwt.sign({user_id: user.user_id, email: user.email, name: user.name, role: user.role}, SERVER_CONFIG.jwtSecret, {expiresIn: '12h'});
    return res.json({token, user: {name: user.name, email: user.email, role: user.role}});
  });
  app.get('/api/usage', requireAuth, async (req, res) => {
    const rows = filterUsage(await loadUsage(), {from: req.query.from, to: req.query.to,
      services: req.query.services ? String(req.query.services).split(',') : undefined, search: req.query.search});
    return res.json({rows, totals: aggregateUsage(rows)});
  });
  app.get('/api/services', requireAuth, async (_req, res) => res.json([...new Set((await loadUsage()).map((row) => row.service))].sort()));
  app.locals.events = EVENTS;
  return app;
}
