/** ₹20 style label; empty when the item has no price yet */
export const formatPrice = (price) => (price ? `₹${price}` : '');

/** Sum of price × count over tally drink groups */
export const totalAmount = (drinks = []) =>
  drinks.reduce((sum, d) => sum + (d.menuItem?.price ?? 0) * d.total, 0);
