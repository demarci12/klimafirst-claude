// A cikkek borítóképei saját munkafotókból (a frontmatterben hivatkozott /images/blog/* fájlok nem léteznek)
const map: Record<string, { n: number; alt: string }> = {
  'futes-klimaval-gazdasagos-e': { n: 0, alt: 'Beltéri klíma növényekkel díszített nappaliban' },
  'klima-kulteri-egyseg-engedely': { n: 1, alt: 'Kültéri klímaegység társasház homlokzatán' },
  'h-tarifa-geo-tarifa-klima': { n: 2, alt: 'Kültéri klímaegység cseréptetőn' },
  'klima-hibak-megoldasok': { n: 3, alt: 'Bekötés közben fotózott kültéri klímaegység' },
  'klima-szereles-ar-budapest-2025': { n: 4, alt: 'Beltéri klíma könyvespolc mellett' },
  'klima-telepites-menete': { n: 5, alt: 'Frissen felszerelt kültéri klímaegység' },
  'klima-karbantartas-fontossaga': { n: 6, alt: 'Kültéri klímaegység kerti fal mellett' },
  'mikor-erdemes-klimat-szerelni': { n: 7, alt: 'Beltéri klíma tetőtéri szobában' },
  'milyen-klimat-vegyek': { n: 8, alt: 'Beltéri klíma világos falon' },
  'inverteres-klima-elonyei': { n: 9, alt: 'Kültéri klímaegység panelház párkányán' },
  'gree-klima-taviranyito-jelek': { n: 10, alt: 'Beltéri klímaegység világos falon' },
  'klima-kondenzviz-elvezetes': { n: 11, alt: 'Kültéri klímaegység a falon, alatta kondenzvíz-cső' },
};
export const postImage = (slug: string) => {
  const m = map[slug] ?? { n: 5, alt: 'Kültéri klímaegység' };
  return { src: `/images/site/cikk-${m.n}.webp`, alt: m.alt };
};
