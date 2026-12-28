import data from '../data/towns.json';
export type Town = (typeof data.towns)[number];
export const towns = data.towns;
export const fejerTowns = data.fejer;
export const pestTowns = towns.filter((t) => t.county === 'Pest').sort((a, b) => a.name.localeCompare(b.name, 'hu'));
export const townUrl = (t: Town) => `/${t.county === 'Pest' ? 'pest-megye' : 'fejer-megye'}/${t.slug}`;
export const bySlug = (slug: string) => towns.find((t) => t.slug === slug)!;
