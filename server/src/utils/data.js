import { readFile } from 'node:fs/promises';
import { SERVER_CONFIG } from '../constants/index.js';
const readTable = async (name) => JSON.parse(await readFile(new URL(name, SERVER_CONFIG.dataDir), 'utf8'));
export const loadUsers = () => readTable('users.json');
export const loadUsage = () => readTable('service-usage.json');
