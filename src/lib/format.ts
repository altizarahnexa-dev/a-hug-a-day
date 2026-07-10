export const formatBDT = (n: number) =>
  new Intl.NumberFormat("en-BD", { maximumFractionDigits: 0 }).format(n);

export const priceBDT = (n: number) => `BDT ${formatBDT(n)}`;
