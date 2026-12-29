/** Ajánlatkérés küldése. Ha a szerver nem tudja továbbítani, a látogató kész SMS-ben küldheti el vagy telefonálhat. */
const TEL = '+36203394164';
const LABELS: Record<string, string> = {
  telepites: 'Klíma telepítés', javitas: 'Klíma javítás', tisztitas: 'Klíma tisztítás', futes: 'Fűtés klímával',
  asap: 'minél előbb', '1het': '1 héten belül', '1ho': '1 hónapon belül', info: 'csak érdeklődöm', kesobb: 'csak tájékozódom',
};

export type LeadError = { message: string; sms?: string };

function smsLink(d: Record<string, string>) {
  const parts = [
    'Árajánlatot kérek a klimaepito.hu oldalról.', `Név: ${d.name}`, `Telefon: ${d.phone}`, d.email && `E-mail: ${d.email}`,
    d.step1 && `Munka: ${LABELS[d.step1] ?? d.step1}`, d.step2 && `Helyiségek: ${d.step2}`,
    d.step3 && `Mikor: ${LABELS[d.step3] ?? d.step3}`, d.place && `Település: ${d.place}`,
  ].filter(Boolean);
  return `sms:${TEL}?&body=${encodeURIComponent(parts.join('\n'))}`;
}

export async function sendLead(data: Record<string, string>): Promise<LeadError | null> {
  const fallback = { message: 'Az online küldés most nem működik, a kérése még nem érkezett meg hozzánk. Küldje el SMS-ben, az adatait már beírtuk, vagy hívjon minket.', sms: smsLink(data) };
  try {
    const r = await fetch('/api/contact', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...data, page: location.pathname }),
    });
    if (r.ok) return null;
    const j = await r.json().catch(() => null);
    return r.status === 400 && j?.error ? { message: j.error } : fallback;
  } catch { return fallback; }
}

/** Hibaüzenet kiírása, szükség esetén SMS és hívás gombbal */
export function showLeadError(box: HTMLElement, { message, sms }: LeadError) {
  const text = document.createElement('span');
  text.textContent = message;
  box.replaceChildren(text);
  if (sms) {
    const row = document.createElement('span');
    row.className = 'mt-3 flex flex-wrap gap-2';
    for (const [label, href] of [['Küldés SMS-ben', sms], ['Hívás: +36 20 339 4164', `tel:${TEL}`]]) {
      const a = document.createElement('a');
      a.href = href; a.textContent = label;
      a.className = 'rounded-full bg-orange-500 px-4 py-2.5 font-semibold text-white';
      row.append(a);
    }
    box.append(row);
  }
  box.classList.remove('hidden');
}
