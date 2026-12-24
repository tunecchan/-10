export function calculateCartTotals(items) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const discountRate = subtotal >= 15000 ? 0.1 : 0;
  const discountAmount = Math.round(subtotal * discountRate);
  const afterDiscount = subtotal - discountAmount;

  const vatAmount = Math.round(afterDiscount * 0.2);
  const total = afterDiscount + vatAmount;

  return {
    totalCount,
    subtotal,
    discountRate,
    discountAmount,
    vatAmount,
    total,
  };
}
