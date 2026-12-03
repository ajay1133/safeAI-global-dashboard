import { API_URL } from '../constants/index.js';
export async function login(email, password) {
  const response = await fetch(`${API_URL}/api/auth/login`, {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({email, password})});
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || 'Unable to sign in');
  return data;
}
