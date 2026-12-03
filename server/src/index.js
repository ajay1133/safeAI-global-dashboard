import 'dotenv/config';
import { createServer } from 'node:http';
import { Server } from 'socket.io';
import { createApp } from './app.js';
import { SERVER_CONFIG, EVENTS } from './constants/index.js';
import { loadUsage } from './utils/data.js';
import { filterUsage, aggregateUsage } from './utils/usage.js';
import jwt from 'jsonwebtoken';
const app = createApp();
const httpServer = createServer(app);
const io = new Server(httpServer, {cors: {origin: SERVER_CONFIG.clientOrigin}});
io.use((socket, next) => {
  try { socket.user = jwt.verify(socket.handshake.auth?.token, SERVER_CONFIG.jwtSecret); next(); }
  catch { next(new Error('Authentication required')); }
});
io.on('connection', (socket) => {
  let filters = {};
  const sendUpdate = async () => {
    try {
      const rows = filterUsage(await loadUsage(), filters);
      socket.emit(EVENTS.UPDATE, {rows, totals: aggregateUsage(rows), updatedAt: new Date().toISOString()});
    } catch { socket.emit(EVENTS.ERROR, {message: 'Unable to load usage data'}); }
  };
  const refreshTimer = setInterval(sendUpdate, 15000);
  socket.on(EVENTS.SUBSCRIBE, (nextFilters = {}) => { filters = nextFilters; sendUpdate(); });
  socket.on('disconnect', () => clearInterval(refreshTimer));
});
httpServer.listen(SERVER_CONFIG.port, () => console.log(`Usage API listening on ${SERVER_CONFIG.port}`));
