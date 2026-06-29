export const dash = '-';

export const formatField = (value: string | number | null): string => {
  if (value === null) {
    return dash;
  }

  if (typeof value === 'number') {
    return new Intl.NumberFormat('en-US').format(value);
  }

  return value;
};
