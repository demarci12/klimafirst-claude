import type { VercelRequest, VercelResponse } from '@vercel/node';

// Ajánlatkérés továbbítása e-mailben (Resend). Szükséges környezeti változók:
// RESEND_API_KEY, CONTACT_TO (vesszővel több cím is lehet), CONTACT_FROM (ellenőrzött domainről)
const LABELS: Record<string, string> = {
  telepites: 'Klíma telepítés', javitas: 'Klíma javítás', tisztitas: 'Klíma tisztítás', futes: 'Fűtés klímával',
  asap: 'Minél előbb', '1het': '1 héten belül', '1ho': '1 hónapon belül', info: 'Csak érdeklődik', kesobb: 'Csak tájékozódik',
};
const clean = (v: unknown, max: number) =>
  (typeof v === 'string' ? v : '').replace(/[\u0000-\u0009\u000b-\u001f]+/g, ' ').trim().slice(0, max);
const line = (v: unknown, max: number) => clean(v, max).replace(/\s+/g, ' ');
const label = (v: unknown) => { const s = line(v, 50); return LABELS[s] ?? s; };

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') return res.status(405).json({ success: false, error: 'Method not allowed' });
  const b = req.body && typeof req.body === 'object' ? req.body : {};

  // Rejtett mező: csak a robotok töltik ki
  if (b.website) return res.status(200).json({ success: true });

  const name = line(b.name, 100);
  const phone = line(b.phone, 30);
  const email = line(b.email, 200);
  if (name.length < 2) return res.status(400).json({ success: false, error: 'Kérjük, adja meg a nevét.' });
  if (phone.replace(/\D/g, '').length < 8) return res.status(400).json({ success: false, error: 'Kérjük, adjon meg egy érvényes telefonszámot.' });
  if (email && !/^[^\s@,<>]+@[^\s@,<>]+\.[^\s@,<>]+$/.test(email)) return res.status(400).json({ success: false, error: 'Kérjük, ellenőrizze az e-mail címet.' });

  const service = label(b.step1 ?? b.service);
  const rows: [string, string][] = [
    ['Név', name], ['Telefon', phone], ['E-mail', email], ['Szolgáltatás', service],
    ['Helyiségek', line(b.step2, 10)], ['Mikor', label(b.step3)], ['Település', line(b.place, 100)],
    ['Üzenet', clean(b.message, 1000)], ['Melyik oldalról', line(b.page, 200)],
  ];
  const text = rows.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\n');

  const { RESEND_API_KEY: key, CONTACT_TO: to, CONTACT_FROM: from } = process.env;
  try {
    if (!key || !to || !from) throw new Error('Hiányzó e-mail-beállítás');
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from, to: to.split(',').map((s) => s.trim()), subject: `Új ajánlatkérés: ${name}${service ? `, ${service}` : ''}`,
        text, ...(email ? { reply_to: email } : {}),
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!r.ok) throw new Error(`Resend ${r.status}: ${(await r.text()).slice(0, 300)}`);
    return res.status(200).json({ success: true });
  } catch (e) {
    // A kérés adatai a naplóból még kimenthetők, ha a küldés nem sikerült
    console.error('AJANLATKERES_NEM_MENT_EL', e instanceof Error ? e.message : e, `\n${text}`);
    return res.status(502).json({ success: false, error: 'Nem sikerült elküldeni a kérést.' });
  }
}
