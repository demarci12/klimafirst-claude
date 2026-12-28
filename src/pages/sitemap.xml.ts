// Webhelytérkép a tényleges oldalakból, a canonical címekkel egyező (perjel nélküli) formában
import { getCollection } from 'astro:content';
import { districts } from '../data/districts';
import { pestTowns, townUrl } from '../lib/towns';

export async function GET() {
  const fixed = Object.keys(import.meta.glob('./**/*.astro'))
    .filter((p) => !p.includes('[') && !p.includes('404'))
    .map((p) => p.replace(/^\./, '').replace(/(\/index)?\.astro$/, '') || '/');
  const posts = (await getCollection('tudastar')).map((p) => `/tudastar/${p.slug}`);
  const urls = [...new Set([...fixed, ...districts.map((d) => `/budapest/${d.slug}`), ...pestTowns.map(townUrl), ...posts])].sort();
  const body = urls.map((u) => `  <url><loc>https://klimaepito.hu${u}</loc></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`, { headers: { 'Content-Type': 'application/xml' } });
}
