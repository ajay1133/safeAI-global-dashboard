import { useState } from 'react';
import Login from './components/Login.jsx';
import Dashboard from './components/Dashboard.jsx';
import { login } from './utils/api.js';
export default function App() {
  const [session, setSession] = useState(() => {try {return JSON.parse(localStorage.getItem('safeai-session'));} catch {return null;}});
  const [error, setError] = useState(''); const [busy, setBusy] = useState(false);
  async function handleLogin(email, password) {
    setBusy(true); setError('');
    try {const next = await login(email, password); localStorage.setItem('safeai-session', JSON.stringify(next)); setSession(next);}
    catch (err) {setError(err.message);}
    finally {setBusy(false);}
  }
  function handleLogout() {localStorage.removeItem('safeai-session'); setSession(null);}
  return session?.token ? <Dashboard session={session} onLogout={handleLogout}/> : <Login onLogin={handleLogin} error={error} busy={busy}/>;
}
