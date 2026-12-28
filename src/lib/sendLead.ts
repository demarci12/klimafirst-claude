/** Ajánlatkérés küldése. Siker esetén null, különben a látogatónak szóló hibaüzenet. */
export async function sendLead(data: Record<string, string>): Promise<string | null> {
  const fallback = 'Nem sikerült elküldeni a kérést. Kérjük, hívjon minket: +36 20 339 4164';
  try {
    const r = await fetch('/api/contact', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...data, page: location.pathname }),
    });
    if (r.ok) return null;
    const j = await r.json().catch(() => null);
    return r.status === 400 && j?.error ? j.error : fallback;
  } catch { return fallback; }
}
