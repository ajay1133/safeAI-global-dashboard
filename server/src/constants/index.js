export const SERVER_CONFIG = {
  port: Number(process.env.PORT || 4000),
  clientOrigin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
  jwtSecret: process.env.JWT_SECRET || 'local-development-secret-change-me',
  demoPassword: process.env.DEMO_PASSWORD || 'ChangeMe123!',
  dataDir: new URL('../../data/', import.meta.url)
};
export const EVENTS = { SUBSCRIBE: 'usage:subscribe', UPDATE: 'usage:update', ERROR: 'usage:error' };
