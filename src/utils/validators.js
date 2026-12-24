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
export const MAX_COMMENT_LENGTH = 200;

export function validateOrderForm(values) {
  const errors = {};

  if (!values.fullName.trim()) {
    errors.fullName = 'Введите ФИО получателя';
  } else if (values.fullName.trim().length < 3) {
    errors.fullName = 'ФИО должно содержать минимум 3 символа';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim()) {
    errors.email = 'Введите email';
  } else if (!emailPattern.test(values.email.trim())) {
    errors.email = 'Некорректный формат email';
  }

  const digits = values.phone.replace(/\D/g, '');
  if (!values.phone.trim()) {
    errors.phone = 'Введите номер телефона';
  } else if (digits.length < 10) {
    errors.phone = 'Номер должен содержать минимум 10 цифр';
  }

  if (values.deliveryType === 'courier' && !values.address.trim()) {
    errors.address = 'Укажите адрес доставки';
  }

  if (values.comment.length > MAX_COMMENT_LENGTH) {
    errors.comment = `Комментарий не должен превышать ${MAX_COMMENT_LENGTH} символов`;
  }

  return errors;
}
