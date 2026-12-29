import pricing from '../data/pricing.json';
const all = [...pricing.installPrices, ...pricing.servicePrices, ...pricing.devicePrices];
export const priceItem = (service: string) => {
  const p = all.find((x) => x.service === service);
  if (!p) throw new Error(`Nincs ilyen tétel az árlistában: ${service}`);
  return p;
};
/** Nettó ár számként (Ft) */
export const net = (service: string) => Number(priceItem(service).price.replace(/\D/g, ''));
export const ft = (n: number) => n.toLocaleString('hu-HU').replace(/\s/g, '.');
/** Bruttó ár 27% ÁFÁ-val, kiírva */
export const gross = (service: string) => `${ft(Math.round(net(service) * 1.27))} Ft`;
export const offer = (service: string) => ({
  '@type': 'Offer', name: service,
  priceSpecification: { '@type': 'PriceSpecification', minPrice: net(service), priceCurrency: 'HUF', valueAddedTaxIncluded: false },
});
