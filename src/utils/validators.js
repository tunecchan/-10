export function validatePriceRange(minPrice, maxPrice) {
  const min = minPrice === '' ? null : Number(minPrice);
  const max = maxPrice === '' ? null : Number(maxPrice);

  if ((min !== null && min < 0) || (max !== null && max < 0)) {
    return 'Цена не может быть отрицательной';
  }

  if (min !== null && max !== null && min > max) {
    return 'Минимальная цена не может превышать максимальную';
  }

  return '';
}
