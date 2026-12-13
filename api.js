// Calls the PHP backend (api/index.php). Always returns JSON: { state } or { error }.
export async function api(action, data = {}) {
  try {
    const r = await fetch('api/index.php?a=' + action, {
      method: 'POST', credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
    return await r.json();
  } catch (e) { return { error: 'Cannot reach the server. Is Apache/PHP running?' }; }
}
