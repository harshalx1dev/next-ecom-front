export const priceFormatter = new Intl.NumberFormat("en-in", {
  style: "currency",
  currency: "USD",
});

export const formatPrice = (value?: string | number) => priceFormatter.format(Number(value));
