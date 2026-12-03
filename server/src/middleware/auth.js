import jwt from 'jsonwebtoken';
import { SERVER_CONFIG } from '../constants/index.js';
export function requireAuth(req, res, next) {
  const token = req.headers.authorization?.replace(/^Bearer\s+/i, '');
  try { req.user = jwt.verify(token, SERVER_CONFIG.jwtSecret); return next(); }
  catch { return res.status(401).json({error: 'Authentication required'}); }
}
